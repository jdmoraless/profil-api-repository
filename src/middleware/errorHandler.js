/**
 * Error handling middleware
 */

const { HTTP_STATUS, ERROR_MESSAGES } = require('../config/constants');
const ApiError = require('../utils/ApiError');
const config = require('../config/env');

/**
 * Handle 404 errors - route not found
 */
const notFoundHandler = (req, res, next) => {
  const error = new ApiError(
    HTTP_STATUS.NOT_FOUND,
    ERROR_MESSAGES.ENDPOINT_NOT_FOUND
  );
  next(error);
};

/**
 * Global error handler
 */
const errorHandler = (err, req, res, next) => {
  let { statusCode, message } = err;

  // Default to 500 if statusCode is not set
  if (!statusCode) {
    statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR;
  }

  // Default message for 500 errors
  if (statusCode === HTTP_STATUS.INTERNAL_SERVER_ERROR && !err.isOperational) {
    message = ERROR_MESSAGES.INTERNAL_ERROR;
  }

  // Log error in development
  if (config.nodeEnv === 'development') {
    console.error('Error:', err);
  }

  res.status(statusCode).json({
    error: true,
    statusCode,
    message,
    ...(config.nodeEnv === 'development' && { stack: err.stack })
  });
};

module.exports = {
  notFoundHandler,
  errorHandler
};
