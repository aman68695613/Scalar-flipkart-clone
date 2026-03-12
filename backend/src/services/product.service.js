const pool = require('../config/db');

const getAllProducts = async ({ search, category, sort }) => {
  let query = `
    SELECT 
      p.*,
      c.name AS category_name,
      c.slug AS category_slug,
      pi.url AS primary_image
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = true
    WHERE 1=1
  `;
  const params = [];

  if (search) {
    params.push(`%${search}%`);
    query += ` AND (p.name ILIKE $${params.length} OR p.brand ILIKE $${params.length})`;
  }

  if (category) {
    params.push(category);
    query += ` AND c.slug = $${params.length}`;
  }

  if (sort === 'price_asc') query += ' ORDER BY p.price ASC';
  else if (sort === 'price_desc') query += ' ORDER BY p.price DESC';
  else if (sort === 'rating') query += ' ORDER BY p.rating DESC';
  else query += ' ORDER BY p.created_at DESC';

  const result = await pool.query(query, params);
  return result.rows;
};

const getProductBySlug = async (slug) => {
  // Get main product
  const productResult = await pool.query(`
    SELECT p.*, c.name AS category_name, c.slug AS category_slug
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.slug = $1
  `, [slug]);

  if (productResult.rows.length === 0) return null;
  const product = productResult.rows[0];

  // Get images
  const imagesResult = await pool.query(
    'SELECT * FROM product_images WHERE product_id = $1 ORDER BY is_primary DESC',
    [product.id]
  );

  // Get specs
  const specsResult = await pool.query(
    'SELECT key, value FROM product_specs WHERE product_id = $1',
    [product.id]
  );

  return {
    ...product,
    images: imagesResult.rows,
    specs: specsResult.rows,
  };
};

module.exports = { getAllProducts, getProductBySlug };
