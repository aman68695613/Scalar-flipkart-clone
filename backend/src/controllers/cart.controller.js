const { getCart, addToCart, updateCartItem, removeFromCart } = require('../services/cart.service');

const fetchCart = async (req, res) => {
  try {
    const cart = await getCart();
    res.json({ success: true, data: cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch cart' });
  }
};

const addItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    if (!productId) return res.status(400).json({ success: false, message: 'productId is required' });
    const cart = await addToCart(productId, quantity || 1);
    res.json({ success: true, data: cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to add item to cart' });
  }
};

const updateItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    if (!productId || quantity === undefined) {
      return res.status(400).json({ success: false, message: 'productId and quantity are required' });
    }
    const cart = await updateCartItem(productId, quantity);
    res.json({ success: true, data: cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to update cart item' });
  }
};

const removeItem = async (req, res) => {
  try {
    const { productId } = req.params;
    const cart = await removeFromCart(parseInt(productId));
    res.json({ success: true, data: cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to remove item from cart' });
  }
};

module.exports = { fetchCart, addItem, updateItem, removeItem };
