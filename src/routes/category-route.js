// category routes

const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category-controller');

// create category
router.post('/', categoryController.createCategory);

// get categories
router.get('/', categoryController.getCategories);

// get category by id
router.get('/:id', categoryController.getCategoryById);

// update category
router.put('/:id', categoryController.updateCategory);

// delete category
router.delete('/:id', categoryController.deleteCategory);

module.exports = router;        