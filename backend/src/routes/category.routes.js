const express = require('express');
const { getCategories } = require('../controllers/category.controller');

const router = express.Router();

router.get('/', getCategories);   // GET /api/categories

module.exports = router;
