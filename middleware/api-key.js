const { hashApiKey: hashKey } = require('../util/api-key');

const requireApiKey = async (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    if(!apiKey){
        return res.status(401).json({ message: 'API key is missing' });
    }

    const rows = await db.apiKeys.find({ hash: hashKey(apiKey) });
    if(rows.length === 0){
        return res.status(403).json({ message: 'Invalid API key' });
    }

    const apiKeyData = rows[0];
    if(apiKeyData.quota <= 0){
        return res.status(429).json({ message: 'API key quota exceeded' });
    }

    await db.apiKeys.update({ id: apiKeyData.id }, { quota: apiKeyData.quota - 1 });

    next();
}

module.exports = { requireApiKey };
