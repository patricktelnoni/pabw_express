const pool = require('../db');

async function createComment(data){
    const {post_id, comment} = data;
    return pool.query("INSERT INTO comments(post_id, comment) VALUE(?,?)", [post_id, comment]);
}

exports = {
    createComment
}