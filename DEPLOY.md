# Deploy ke VPS (Ubuntu) + CI/CD GitHub Actions

Alur: push ke `main` → GitHub Actions menjalankan CI (install, syntax check, smoke test) →
jika lolos, SSH ke VPS → `git pull` → `npm ci` → `pm2 reload`.

## 1. Setup VPS (sekali saja)

```bash
# Login sebagai root, buat user khusus deploy (jangan pakai root)
adduser deploy
usermod -aG sudo deploy
su - deploy

# Node.js 22 LTS
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs git nginx mysql-server

# PM2 (process manager, auto-restart & jalan saat reboot)
sudo npm install -g pm2
pm2 startup systemd   # jalankan perintah yang dicetaknya

# Firewall: hanya SSH dan HTTP/HTTPS. Port 3000 & 3306 TIDAK dibuka ke publik
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

### Database MySQL
```bash
sudo mysql
CREATE DATABASE nama_db;
CREATE USER 'app'@'localhost' IDENTIFIED BY 'password-kuat';
GRANT ALL PRIVILEGES ON nama_db.* TO 'app'@'localhost';
FLUSH PRIVILEGES;
```

### Clone project & buat .env
```bash
cd ~
git clone https://github.com/USERNAME/REPO.git express-api   # repo private: pakai deploy key
cd express-api
cp .env.example .env
nano .env          # isi kredensial DB & API_KEY produksi
chmod 600 .env
npm ci --omit=dev
pm2 start ecosystem.config.js
pm2 save
```

### DNS
Di panel registrar domain, buat record berikut (arahkan ke IP VPS):

| Type | Name  | Value  |
|------|-------|--------|
| A    | `@`   | IP_VPS |
| A    | `www` | IP_VPS |

Cek dengan `dig +short backtest-platform.cloud` sampai muncul IP VPS (bisa butuh beberapa menit).

### Nginx (reverse proxy di subpath /express) + HTTPS
```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/backtest-platform.cloud
sudo ln -s /etc/nginx/sites-available/backtest-platform.cloud /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx

# SSL gratis dari Let's Encrypt (otomatis menambah blok HTTPS + redirect HTTP->HTTPS)
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d backtest-platform.cloud -d www.backtest-platform.cloud
```

Tes:
```bash
curl -i https://backtest-platform.cloud/express/posts
```

Catatan subpath: Nginx membuang prefix `/express`, jadi di Express route tetap
`/posts`, `/produks`, dst. Jika nanti ada HTML yang memakai link absolut
(`href="/css/..."`, `fetch("/posts")`), ubah menjadi relatif (`css/...`, `posts`)
atau tambahkan prefix `/express/`.

## 2. SSH key untuk GitHub Actions

Di komputer lokal:
```bash
ssh-keygen -t ed25519 -C "github-actions" -f ~/.ssh/gh_actions -N ""
ssh-copy-id -i ~/.ssh/gh_actions.pub deploy@IP_VPS
```

## 3. GitHub Secrets

Repo → Settings → Secrets and variables → Actions → New repository secret:

| Secret        | Isi                                         |
|---------------|---------------------------------------------|
| `VPS_HOST`    | IP atau domain VPS                          |
| `VPS_USER`    | `deploy`                                    |
| `VPS_SSH_KEY` | isi file `~/.ssh/gh_actions` (private key)  |
| `VPS_PORT`    | `22` (opsional)                             |
| `APP_DIR`     | `/home/deploy/express-api`                  |

Setelah itu setiap push ke `main` akan otomatis deploy. Pantau di tab **Actions**.

## Perintah berguna di VPS
```bash
pm2 status
pm2 logs express-api
pm2 restart express-api
```
