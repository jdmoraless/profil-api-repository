/**
 * Profile data model
 * In a real application, this would connect to a database
 */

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

/**
 * Get all profiles
 * @returns {Array} Array of all profiles
 */
const getAllProfiles = () => {
  return profiles;
};

/**
 * Get profile by ID
 * @param {number} id - Profile ID
 * @returns {Object|null} Profile object or null if not found
 */
const getProfileById = (id) => {
  return profiles.find(profile => profile.id === id) || null;
};

/**
 * Get profile count
 * @returns {number} Total number of profiles
 */
const getProfileCount = () => {
  return profiles.length;
};

module.exports = {
  getAllProfiles,
  getProfileById,
  getProfileCount
};
