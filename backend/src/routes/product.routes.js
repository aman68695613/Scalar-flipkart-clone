const express = require('express');
const { getProducts, getProduct } = require('../controllers/product.controller');

const router = express.Router();

router.get('/', getProducts);           // GET /api/products
router.get('/:slug', getProduct);       // GET /api/products/:slug

module.exports = router;
