/**
 * CORS middleware configuration
 */
const cors = require('cors');
const { frontendUrl } = require('../config/env');

module.exports = cors({
  origin: frontendUrl,
  credentials: true,
});

