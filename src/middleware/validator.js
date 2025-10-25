/**
 * Input validation middleware
 */

const ApiError = require('../utils/ApiError');
const { HTTP_STATUS, ERROR_MESSAGES } = require('../config/constants');

/**
 * Validate profile ID parameter
 */
const validateProfileId = (req, res, next) => {
  const id = req.params.id;

  if (!id) {
    return next(new ApiError(HTTP_STATUS.BAD_REQUEST, 'ID parameter is required'));
  }

  if (isNaN(parseInt(id))) {
    return next(new ApiError(HTTP_STATUS.BAD_REQUEST, ERROR_MESSAGES.INVALID_ID));
  }

  next();
};

module.exports = {
  validateProfileId
};
