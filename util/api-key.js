import crypto from 'node:crypto';

export const hashApiKey = (input) => {
    const hash = crypto.createHash('sha256').update(input).digest('hex');
    return hash;
}

const raw = crypto.randomBytes(32).toString('hex');

await db.apiKeys.insert({
    name: "Partner A",
    hash: hashApiKey(raw),
    quota: 1000,
});

console.log('API Key:', raw);