const jwt = require('jsonwebtoken');

const login = async (req, res) => {
    const user = await verifyCredentials(req.body);
    if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    const access = jwt.sign({ id: user.id, username: user.username }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
    const refresh = jwt.sign({ id: user.id, username: user.username }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });

    res.cookie('refreshToken', refresh, {
        httpOnly: true,
        secure: true,
        sameSite: 'Strict',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.json({ access });
}

module.exports = { login };
