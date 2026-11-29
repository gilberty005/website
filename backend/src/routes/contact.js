/**
 * Contact form routes
 */
const express = require('express');
const router = express.Router();
const { sendContactEmail } = require('../services/email');

/**
 * POST /api/contact
 * Handle contact form submissions
 */
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Basic validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Send email using Resend
    const data = await sendContactEmail({ name, email, subject, message });

    console.log('Email sent successfully:', data);
    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ error: error.message || 'Failed to send email' });
  }
});

module.exports = router;

