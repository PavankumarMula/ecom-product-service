// routes for products
const express = require('express');
const router = express.Router();
const productController = require('../controllers/product-controller');

// create product
router.post('/', productController.createProduct);

// get products
router.get('/', productController.getProducts);

// get product by id
router.get('/:id', productController.getProductById);

// update product
router.patch('/:id', productController.updateProduct);

// delete product
router.delete('/:id', productController.deleteProduct);

module.exports = router;