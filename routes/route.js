const express = require('express');
const { auth } = require('../middleware/auth');
const router = express.Router();

const PostController = require('../controller/post-controller');
const ProductController = require('../controller/product-controller');
// post
router.get('/posts', PostController.getAllPost);
router.get('/posts/:id', PostController.getPostById);


// product
router.get('/produks', auth, ProductController.getAllProduks);
router.get('/produks/:id', ProductController.getProdukById);



module.exports = {router};
