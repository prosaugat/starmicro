// src/helpers/jwt.js
const jwt = require("jsonwebtoken");

exports.generateAccessToken = (user) => {
  return jwt.sign(
    { id: user.id, username: user.username }, 
    process.env.JWT_SECRET,
    { 
      expiresIn: process.env.JWT_EXPIRES_IN || '15m',
      issuer: 'microinsurance-auth', // MUST MATCH VERIFICATION
      algorithm: 'HS256' // Explicitly set
    }
  );
};

exports.generateRefreshToken = (user) => {
  return jwt.sign(
    { id: user.id }, 
    process.env.JWT_REFRESH_SECRET,
    { 
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
      issuer: 'microinsurance-auth', // MUST MATCH VERIFICATION
      algorithm: 'HS256' // Explicitly set
    }
  );
};