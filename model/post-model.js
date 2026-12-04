const pool = require('../db');

async function createPost(data){
    const {title, body} = data;
    return pool.query("INSERT INTO posts(title, body) VALUE(?,?)", [title, body]);
}
async function getAllPosts(){
    const [rows] = await pool.query("SELECT * FROM posts");
    return rows;
}

async function getPostById(id){
    // PARAMETERIZED QUERY
    // PDO
    const [row] = await pool.query("SELECT * FROM posts WHERE id = ?", [id]);
    return row;
}

module.exports = {
    createPost,
    getAllPosts,
    getPostById
}