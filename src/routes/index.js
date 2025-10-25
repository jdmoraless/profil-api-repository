/**
 * Main routes file
 */

const express = require('express');
const router = express.Router();
const profileRoutes = require('./profileRoutes');
const { API_VERSION } = require('../config/constants');

// Health check endpoint
router.get('/', (req, res) => {
  res.json({
    message: 'Profile API Service',
    version: API_VERSION,
    status: 'running',
    endpoints: {
      profile: '/api/profile/:id',
      allProfiles: '/api/profiles'
    }
  });
});

// Profile routes
router.use('/profiles', profileRoutes);
router.use('/profile', profileRoutes);

module.exports = router;
