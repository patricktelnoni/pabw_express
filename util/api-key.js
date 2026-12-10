const crypto = require('node:crypto');

const hashApiKey = (input) => {
    const hash = crypto.createHash('sha256').update(input).digest('hex');
    return hash;
}

// Jalankan langsung (node util/api-key.js) untuk generate API key baru
const generateApiKey = async () => {
    const raw = crypto.randomBytes(32).toString('hex');

    await db.apiKeys.insert({
        name: "Partner A",
        hash: hashApiKey(raw),
        quota: 1000,
    });

    console.log('API Key:', raw);
};

if (require.main === module) {
    generateApiKey();
}

module.exports = { hashApiKey };
