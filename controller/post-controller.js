const PostModel = require('../model/post-model');

async function createPost(req, res){
    await PostModel.createPost(req.body)
        .then((hasilQuery) => {
            res.status(200).json(hasilQuery);
        });
}

async function getAllPost(req, res){
    /* 
        $hasilQuery = PostModel::all();
        return response->json($hasilQuery);
    */
    await PostModel
            .getAllPosts()
            .then((hasilQuery) => {
                res.status(200).json(hasilQuery);
            });
}

async function getPostById(req, res){
    const {id} = req.params;

    await PostModel
            .getPostById(id)
            .then((hasilQuery)=> {
                res.status(200).json(hasilQuery);
            });
}

async function deletePost(req, res){
    const {id} = req.params;

    await PostModel
            .deletePost(id)
            .then((hasilQuery)=> {
                res.status(200).json(hasilQuery);
            });
}

async function updatePost(req, res){
    const {id} = req.params;

    await PostModel
            .updatePost(id, req.body)
            .then((hasilQuery)=> {
                res.status(200).json(hasilQuery);
            });
}   



module.exports = {
    createPost,
    getAllPost,
    getPostById,
    deletePost, 
    updatePost
}



