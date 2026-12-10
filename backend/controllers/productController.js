const ProductModel = require('../models/productModel');

exports.getAllProducts = async (req, res) => {
  try {
    const { category, search } = req.query;
    const products = await ProductModel.findAll({ category, search });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load products' });
  }
};
