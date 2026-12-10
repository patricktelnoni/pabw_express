const CommentModel = require('../model/comment-model');

async function createComment(req, res){
    await CommentModel.createComment(req.body)
        .then((hasilQuery) => {
            res.status(200).json(hasilQuery);
        });
}

async function getAllComments(req, res){
    await CommentModel.getAllComments()
        .then((hasilQuery) => {
            res.status(200).json(hasilQuery);
        });
}

module.exports = {
    createComment,
    getAllComments
}