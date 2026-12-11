async function getBarang(req, res) {
    try {
        const barang = await Barang.findAll();
        res.json(barang);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getBarang
};