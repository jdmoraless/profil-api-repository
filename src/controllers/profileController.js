/**
 * Profile controller - handles business logic for profile operations
 */

const profileModel = require('../models/profileModel');
const ApiError = require('../utils/ApiError');
const { HTTP_STATUS, ERROR_MESSAGES } = require('../config/constants');

/**
 * Get profile by ID
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const getProfileById = (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      throw new ApiError(HTTP_STATUS.BAD_REQUEST, ERROR_MESSAGES.INVALID_ID);
    }

    const profile = profileModel.getProfileById(id);

    if (!profile) {
      throw new ApiError(
        HTTP_STATUS.NOT_FOUND,
        `${ERROR_MESSAGES.PROFILE_NOT_FOUND} with ID ${id}`
      );
    }

    res.status(HTTP_STATUS.OK).json(profile);
  } catch (error) {
    next(error);
  }
};

/**
 * Get all profiles
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const getAllProfiles = (req, res, next) => {
  try {
    const profiles = profileModel.getAllProfiles();
    const count = profileModel.getProfileCount();

    res.status(HTTP_STATUS.OK).json({
      count,
      profiles
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfileById,
  getAllProfiles
};
