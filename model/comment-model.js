const pool = require('../db');

async function createComment(data){
    const {post_id, comment} = data;
    return pool.query("INSERT INTO comments(post_id, comment) VALUE(?,?)", [post_id, comment]);
}

async function getAllComments(){
    return pool.query("SELECT * FROM comments");
}

exports = {
    createComment,
    getAllComments
}