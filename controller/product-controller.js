const Produk = require('../model/product-model');

async function getAllProduks() {
  return await Produk.getAllProduks();
}

async function getProdukById(id) {
  return await Produk.getProdukById(id);
}

module.exports = {
  getAllProduks,
  getProdukById
};