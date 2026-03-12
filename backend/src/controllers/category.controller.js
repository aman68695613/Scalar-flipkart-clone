const { getAllCategories } = require('../services/category.service');

const getCategories = async (req, res) => {
  try {
    const categories = await getAllCategories();
    res.json({ success: true, data: categories });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch categories' });
  }
};

module.exports = { getCategories };
