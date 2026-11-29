/**
 * Environment configuration and validation
 */
require('dotenv').config();

const requiredEnvVars = ['RESEND_API_KEY'];

const validateEnv = () => {
  const missing = requiredEnvVars.filter(key => !process.env[key]);
  if (missing.length > 0) {
    console.warn(`Warning: Missing environment variables: ${missing.join(', ')}`);
  }
};

validateEnv();

module.exports = {
  port: process.env.PORT || 3001,
  resendApiKey: process.env.RESEND_API_KEY,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  nodeEnv: process.env.NODE_ENV || 'development',
};

