/**
 * Application constants
 */

const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
};

const ERROR_MESSAGES = {
  INVALID_ID: 'Invalid ID format. ID must be a number',
  PROFILE_NOT_FOUND: 'Profile not found',
  ENDPOINT_NOT_FOUND: 'The requested endpoint does not exist',
  INTERNAL_ERROR: 'Something went wrong on the server'
};

const API_VERSION = '1.0.0';

module.exports = {
  HTTP_STATUS,
  ERROR_MESSAGES,
  API_VERSION
};
