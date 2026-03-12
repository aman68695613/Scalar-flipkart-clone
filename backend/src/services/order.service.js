const pool = require('../config/db');
const { getCart, clearCart } = require('./cart.service');

const DEFAULT_USER_ID = 1;

const placeOrder = async ({ fullName, phone, line1, line2, city, state, pincode }) => {
  const cart = await getCart();

  if (cart.items.length === 0) {
    throw new Error('Cart is empty');
  }

  // Insert address
  const addressResult = await pool.query(`
    INSERT INTO addresses (user_id, full_name, phone, line1, line2, city, state, pincode)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING id
  `, [DEFAULT_USER_ID, fullName, phone, line1, line2 || null, city, state, pincode]);

  const addressId = addressResult.rows[0].id;

  // Insert order
  const orderResult = await pool.query(`
    INSERT INTO orders (user_id, address_id, total_amount)
    VALUES ($1, $2, $3)
    RETURNING id
  `, [DEFAULT_USER_ID, addressId, cart.total]);

  const orderId = orderResult.rows[0].id;

  // Insert order items (price snapshot)
  for (const item of cart.items) {
    await pool.query(`
      INSERT INTO order_items (order_id, product_id, quantity, price)
      VALUES ($1, $2, $3, $4)
    `, [orderId, item.product_id, item.quantity, item.price]);
  }

  // Clear the cart after order placed
  await clearCart();

  return getOrderById(orderId);
};

const getOrderById = async (orderId) => {
  const orderResult = await pool.query(`
    SELECT 
      o.id, o.status, o.total_amount, o.created_at,
      a.full_name, a.phone, a.line1, a.line2,
      a.city, a.state, a.pincode
    FROM orders o
    JOIN addresses a ON o.address_id = a.id
    WHERE o.id = $1 AND o.user_id = $2
  `, [orderId, DEFAULT_USER_ID]);

  if (orderResult.rows.length === 0) return null;
  const order = orderResult.rows[0];

  const itemsResult = await pool.query(`
    SELECT 
      oi.quantity, oi.price,
      p.id AS product_id, p.name, p.slug, p.brand,
      pi.url AS image
    FROM order_items oi
    JOIN products p ON oi.product_id = p.id
    LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = true
    WHERE oi.order_id = $1
  `, [orderId]);

  return { ...order, items: itemsResult.rows };
};

const getOrderHistory = async () => {
  const ordersResult = await pool.query(`
    SELECT o.id, o.status, o.total_amount, o.created_at,
           a.city, a.state
    FROM orders o
    JOIN addresses a ON o.address_id = a.id
    WHERE o.user_id = $1
    ORDER BY o.created_at DESC
  `, [DEFAULT_USER_ID]);

  return ordersResult.rows;
};

module.exports = { placeOrder, getOrderById, getOrderHistory };
