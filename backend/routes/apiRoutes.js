const express = require('express');
const router = express.Router();
const pool = require('../db');
const categoryController = require('../controllers/categoryController');
const productController = require('../controllers/productController');
const inquiryController = require('../controllers/inquiryController');

router.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'mysql_connected' });
  } catch (err) {
    res.json({ status: 'ok', database: 'fallback_mode', message: err.message });
  }
});

router.get('/categories', categoryController.getAllCategories);
router.get('/products', productController.getAllProducts);
router.post('/inquiries', inquiryController.createInquiry);

module.exports = router;
