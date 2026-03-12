const { placeOrder, getOrderById, getOrderHistory } = require('../services/order.service');

const createOrder = async (req, res) => {
  try {
    const { fullName, phone, line1, line2, city, state, pincode } = req.body;

    if (!fullName || !phone || !line1 || !city || !state || !pincode) {
      return res.status(400).json({ success: false, message: 'All address fields are required' });
    }

    const order = await placeOrder({ fullName, phone, line1, line2, city, state, pincode });
    res.status(201).json({ success: true, data: order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message || 'Failed to place order' });
  }
};

const getOrder = async (req, res) => {
  try {
    const order = await getOrderById(parseInt(req.params.id));
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, data: order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch order' });
  }
};

const getHistory = async (req, res) => {
  try {
    const orders = await getOrderHistory();
    res.json({ success: true, data: orders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch order history' });
  }
};

module.exports = { createOrder, getOrder, getHistory };
