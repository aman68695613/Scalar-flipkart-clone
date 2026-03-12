const { getAllProducts, getProductBySlug } = require('../services/product.service');

const getProducts = async (req, res) => {
  try {
    const { search, category, sort } = req.query;
    const products = await getAllProducts({ search, category, sort });
    res.json({ success: true, data: products });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch products' });
  }
};

const getProduct = async (req, res) => {
  try {
    const product = await getProductBySlug(req.params.slug);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch product' });
  }
};

module.exports = { getProducts, getProduct };
