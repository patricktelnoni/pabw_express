
function validateProdukData(nama, harga) {
  if (!nama || !harga) {
    return { valid: false, message: 'Nama dan harga produk tidak boleh kosong' };
  }
  if (typeof nama !== 'string' || typeof harga !== 'number') {
    return { valid: false, message: 'Nama harus berupa string dan harga harus berupa angka' };
  }
  return { valid: true };
}

module.exports = {
  validateProdukData
};