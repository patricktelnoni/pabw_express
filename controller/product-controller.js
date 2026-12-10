const Produk = require('../model/product-model');
const { validateProdukData } = require('../validator/validate-input-produk');

async function createProduk(req, res, next){
  const { nama, harga } = req.body;
  const validation = validateProdukData(nama, harga);
  if (!validation.valid) {
    return res.status(400).json({ message: validation.message });
  }

  try {
    const newProduk = await Produk.createProduk(nama, harga);
    res.status(201).json(newProduk);
  } catch (error) {
    next(error);
  }
}


async function deleteProduk(req, res) {
  const { id } = req.params;

  if (id === null) {
    return res.status(400).json({ message: 'ID produk tidak boleh kosong' });
  }

  const deletedProduk = await Produk.deleteProduk(id);
  if (!deletedProduk) {
    return res.status(404).json({ message: 'Produk tidak ditemukan' });
  } else {
    return res.status(200).json({ message: 'Produk berhasil dihapus' });
  }
}
async function getAllProduks(req, res) {
  const {hargaMin, hargaMax, page} = req.query;

  let hasilQuery = await Produk.getAllProduks();

  if(hargaMin !== undefined || hargaMax !== undefined){
    hasilQuery  = hasilQuery.filter(produk => produk.harga >= hargaMin && produk.harga <=hargaMax);
    
  }
  hasilQuery  = hasilQuery.slice(page, page + 5);
  res.status(200).json(hasilQuery);
}
async function getProdukById(req, res) {
  const {id} = req.params;
  
  if(id === null){
    return res.status(400).json({ message: 'ID produk tidak boleh kosong' });
  }

  const dataProduk = await Produk.getProdukById(id);
  if(!dataProduk){
    return res.status(404).json({ message: 'Produk tidak ditemukan' });
  }
  else{
    return res.status(200).json(dataProduk);
  }
}

module.exports = {
  createProduk,
  getAllProduks,
  getProdukById,
  deleteProduk
};