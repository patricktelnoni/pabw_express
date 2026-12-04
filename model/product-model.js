const pool = require('../db');

const BASE_SELECT = 'SELECT * FROM produks';

async function getAllProduks() {
  const [rows] = await pool.query(`${BASE_SELECT} ORDER BY id DESC`);
  return rows;
}

async function getProdukById(id) {
  const [rows] = await pool.query(`${BASE_SELECT} WHERE id = ?`, [id]);
  return rows[0];
}

async function createProduk(nama, harga) {
  const [result] = await pool.query('INSERT INTO produks (nama, harga) VALUES (?, ?)', [nama, harga]);
  return { id: result.insertId, nama, harga };
}

async function updateProduk(id, nama, harga) {
  const [result] = await pool.query('UPDATE produks SET nama = ?, harga = ? WHERE id = ?', [nama, harga, id]);
  return result.affectedRows > 0;
}

async function deleteProduk(id) {
  const [result] = await pool.query('DELETE FROM produks WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = {
  getAllProduks,
  getProdukById,
  createProduk,
  updateProduk,
  deleteProduk
};