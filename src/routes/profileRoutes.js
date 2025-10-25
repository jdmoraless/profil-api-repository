/**
 * Profile routes
 */

const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');

// GET /api/profiles - Get all profiles
router.get('/', profileController.getAllProfiles);

// GET /api/profile/:id - Get profile by ID
router.get('/:id', profileController.getProfileById);

module.exports = router;
