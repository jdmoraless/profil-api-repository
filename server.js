/**
 * Server entry point
 * This file is responsible for starting the HTTP server
 */

const app = require('./src/app');
const config = require('./src/config/env');

const PORT = config.port;

// Start server
const server = app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════╗
║   Profile API Service                      ║
╚═══════════════════════════════════════════╝

Server running on: http://localhost:${PORT}
Environment: ${config.nodeEnv}
API Version: ${config.apiVersion}

Press Ctrl+C to stop the server
  `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});

module.exports = server;
