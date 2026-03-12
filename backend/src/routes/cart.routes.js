const express = require('express');
const { fetchCart, addItem, updateItem, removeItem } = require('../controllers/cart.controller');

const router = express.Router();

router.get('/', fetchCart);                     // GET    /api/cart
router.post('/add', addItem);                   // POST   /api/cart/add
router.put('/update', updateItem);              // PUT    /api/cart/update
router.delete('/remove/:productId', removeItem);// DELETE /api/cart/remove/:productId

module.exports = router;
