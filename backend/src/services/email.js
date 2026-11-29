/**
 * Email service using Resend
 */
const { Resend } = require('resend');
const { resendApiKey } = require('../config/env');

const resend = new Resend(resendApiKey);

/**
 * Send contact form email
 * @param {Object} contactData - Contact form data
 * @param {string} contactData.name - Sender's name
 * @param {string} contactData.email - Sender's email
 * @param {string} contactData.subject - Email subject
 * @param {string} contactData.message - Message content
 * @returns {Promise<Object>} Resend API response
 */
const sendContactEmail = async ({ name, email, subject, message }) => {
  const { data, error } = await resend.emails.send({
    from: 'Contact Form <noreply@gilbertworld.com>',
    to: ['gilberty005@gmail.com'],
    subject: `Contact Form: ${subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">New Contact Form Submission</h2>
        <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <div style="background: white; padding: 15px; border-radius: 4px; margin-top: 10px;">
            ${message.replace(/\n/g, '<br>')}
          </div>
        </div>
        <p style="color: #666; font-size: 12px;">
          Sent from your website contact form on ${new Date().toLocaleString()}
        </p>
      </div>
    `,
  });

  if (error) {
    throw new Error(`Resend error: ${error.message}`);
  }

  return data;
};

module.exports = {
  sendContactEmail,
};

