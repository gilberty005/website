/**
 * Main server entry point
 */
const express = require('express');
const { port, resendApiKey, frontendUrl } = require('./src/config/env');
const securityMiddleware = require('./src/middleware/security');
const corsMiddleware = require('./src/middleware/cors');
const rateLimiter = require('./src/middleware/rateLimiter');
const contactRoutes = require('./src/routes/contact');
const healthRoutes = require('./src/routes/health');

const app = express();

// Trust Railway's proxy for correct client IPs
app.set('trust proxy', 1);

// Log startup information
console.log('Starting backend...');
console.log('RESEND_API_KEY:', resendApiKey ? 'set' : 'NOT SET');
console.log('FRONTEND_URL:', frontendUrl);
console.log('PORT:', port);

// Middleware
app.use(securityMiddleware);
app.use(rateLimiter);
app.use(corsMiddleware);
app.use(express.json());

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/contact', contactRoutes);

// Catch-all route to keep Railway container alive
app.get('*', (req, res) => {
  res.status(200).send('Backend is running');
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

// Error handling
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
}); 