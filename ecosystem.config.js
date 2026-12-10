// Konfigurasi PM2 untuk menjalankan aplikasi di VPS
module.exports = {
  apps: [
    {
      name: 'express-api',
      script: 'index.js',
      instances: 1,
      autorestart: true,
      max_memory_restart: '300M',
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
