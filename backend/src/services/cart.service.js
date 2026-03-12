const pool = require('../config/db');

const DEFAULT_USER_ID = 1;

const getCart = async () => {
  const cartResult = await pool.query(
    'SELECT id FROM carts WHERE user_id = $1',
    [DEFAULT_USER_ID]
  );
  if (cartResult.rows.length === 0) return { items: [], subtotal: 0, total: 0 };
  const cartId = cartResult.rows[0].id;

  const items = await pool.query(`
    SELECT 
      ci.id AS cart_item_id,
      ci.quantity,
      p.id AS product_id,
      p.name,
      p.slug,
      p.price,
      p.original_price,
      p.discount_percent,
      p.stock,
      p.brand,
      pi.url AS image
    FROM cart_items ci
    JOIN products p ON ci.product_id = p.id
    LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = true
    WHERE ci.cart_id = $1
  `, [cartId]);

  const cartItems = items.rows;
  const subtotal = cartItems.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0);

  return { items: cartItems, subtotal, total: subtotal };
};

const addToCart = async (productId, quantity = 1) => {
  const cartResult = await pool.query(
    'SELECT id FROM carts WHERE user_id = $1',
    [DEFAULT_USER_ID]
  );
  const cartId = cartResult.rows[0].id;

  // If product already in cart, increment quantity
  const existing = await pool.query(
    'SELECT id, quantity FROM cart_items WHERE cart_id = $1 AND product_id = $2',
    [cartId, productId]
  );

  if (existing.rows.length > 0) {
    await pool.query(
      'UPDATE cart_items SET quantity = quantity + $1 WHERE cart_id = $2 AND product_id = $3',
      [quantity, cartId, productId]
    );
  } else {
    await pool.query(
      'INSERT INTO cart_items (cart_id, product_id, quantity) VALUES ($1, $2, $3)',
      [cartId, productId, quantity]
    );
  }

  return getCart();
};

const updateCartItem = async (productId, quantity) => {
  const cartResult = await pool.query(
    'SELECT id FROM carts WHERE user_id = $1',
    [DEFAULT_USER_ID]
  );
  const cartId = cartResult.rows[0].id;

  if (quantity <= 0) {
    await pool.query(
      'DELETE FROM cart_items WHERE cart_id = $1 AND product_id = $2',
      [cartId, productId]
    );
  } else {
    await pool.query(
      'UPDATE cart_items SET quantity = $1 WHERE cart_id = $2 AND product_id = $3',
      [quantity, cartId, productId]
    );
  }

  return getCart();
};

const removeFromCart = async (productId) => {
  const cartResult = await pool.query(
    'SELECT id FROM carts WHERE user_id = $1',
    [DEFAULT_USER_ID]
  );
  const cartId = cartResult.rows[0].id;

  await pool.query(
    'DELETE FROM cart_items WHERE cart_id = $1 AND product_id = $2',
    [cartId, productId]
  );

  return getCart();
};

const clearCart = async () => {
  const cartResult = await pool.query(
    'SELECT id FROM carts WHERE user_id = $1',
    [DEFAULT_USER_ID]
  );
  const cartId = cartResult.rows[0].id;
  await pool.query('DELETE FROM cart_items WHERE cart_id = $1', [cartId]);
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };
