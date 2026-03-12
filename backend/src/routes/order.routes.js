const express = require('express');
const { createOrder, getOrder, getHistory } = require('../controllers/order.controller');

const router = express.Router();

router.post('/', createOrder);          // POST /api/orders
router.get('/history', getHistory);     // GET  /api/orders/history
router.get('/:id', getOrder);           // GET  /api/orders/:id

module.exports = router;
