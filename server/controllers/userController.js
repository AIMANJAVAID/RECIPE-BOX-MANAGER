const asyncHandler = require('../utils/asyncHandler');
const { sanitizeUser } = require('./authController');
const { uploadImageBuffer } = require('../services/cloudinaryService');

const getProfile = asyncHandler(async (req, res) => {
  res.json({ success: true, user: sanitizeUser(req.user) });
});

const updateProfile = asyncHandler(async (req, res) => {
  const { name, preferredLanguage } = req.body;

  if (name !== undefined) req.user.name = name.trim();
  if (preferredLanguage !== undefined) {
    if (!['en', 'ur'].includes(preferredLanguage)) {
      const error = new Error('preferredLanguage must be en or ur');
      error.statusCode = 400;
      throw error;
    }
    req.user.preferredLanguage = preferredLanguage;
  }

  if (req.file) {
    const result = await uploadImageBuffer(req.file.buffer, 'recipebox/profiles');
    req.user.profileImage = result.secure_url;
  }

  await req.user.save();
  res.json({ success: true, user: sanitizeUser(req.user) });
});

module.exports = { getProfile, updateProfile };
