const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = 3005;

// Basic middlewares
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(morgan('dev')); // HTTP request logger

// Sample profile data
const profiles = [
  {
    id: 1,
    name: 'John Doe',
    role: 'Software Engineer',
    description: 'Full-stack developer with 5 years of experience in building scalable web applications'
  },
  {
    id: 2,
    name: 'Jane Smith',
    role: 'Product Manager',
    description: 'Experienced product manager focused on delivering user-centric solutions'
  },
  {
    id: 3,
    name: 'Mike Johnson',
    role: 'UX Designer',
    description: 'Creative designer passionate about creating intuitive user experiences'
  },
  {
    id: 4,
    name: 'Sarah Williams',
    role: 'Data Scientist',
    description: 'Data scientist specializing in machine learning and predictive analytics'
  }
];

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Profile API Service',
    version: '1.0.0',
    endpoints: {
      profile: '/api/profile/:id',
      allProfiles: '/api/profiles'
    }
  });
});

// Get profile by ID
app.get('/api/profile/:id', (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: 'Invalid ID format',
      message: 'ID must be a number'
    });
  }

  const profile = profiles.find(p => p.id === id);

  if (!profile) {
    return res.status(404).json({
      error: 'Profile not found',
      message: `No profile found with ID ${id}`
    });
  }

  res.json(profile);
});

// Get all profiles
app.get('/api/profiles', (req, res) => {
  res.json({
    count: profiles.length,
    profiles: profiles
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested endpoint does not exist'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'Something went wrong on the server'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
