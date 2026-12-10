const InquiryModel = require('../models/inquiryModel');

exports.createInquiry = async (req, res) => {
  const { name, company, phone, email, product_name, quantity, message } = req.body;
  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Name, phone, and message are required.' });
  }

  try {
    const result = await InquiryModel.create({
      name,
      company,
      phone,
      email,
      product_name,
      quantity,
      message,
    });
    res.status(201).json({
      success: true,
      id: result.id,
      message: result.persisted
        ? 'Inquiry submitted successfully! Our team will contact you shortly.'
        : 'Inquiry received! (Demo mode — connect MySQL to persist records).',
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit inquiry.' });
  }
};
