const express = require('express')
const router = express.Router();

const PostController = require('../controller/post-controller');

router.get('/posts', PostController.getAllPost);
router.get('/posts/:id', PostController.getPostById);

module.exports = {router};
