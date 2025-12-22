// src/controllers/authController.js
const bcrypt = require('bcryptjs');
const db = require('../config/db');
const { validatePassword } = require('../helpers/passwordValidator');

// Cookie configuration helper
const getClearCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  domain: process.env.NODE_ENV === 'production' ? process.env.COOKIE_DOMAIN : 'localhost'
});

/**
 * Secure password change handler
 * @security
 * - Requires authentication via JWT
 * - Validates current password
 * - Enforces strong password policy
 * - Invalidates all sessions after change
 * - Prevents timing attacks
 */
exports.changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const userId = req.user.id; // From auth middleware

  // Input validation
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ 
      error: 'Current password and new password are required' 
    });
  }

  if (!validatePassword(newPassword)) {
    return res.status(400).json({
      error: 'Password must be 8+ characters with uppercase, lowercase, number, and special character'
    });
  }

  try {
    // 1. Fetch user's current password hash
    const userResult = await db.query(
      "SELECT password_hash FROM users WHERE id = ? AND is_active = 1",
      [userId]
    );

    if (!userResult.success || userResult.data.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const { password_hash: currentHash } = userResult.data[0];

    // 2. Verify current password (with timing attack protection)
    const isMatch = await bcrypt.compare(currentPassword, currentHash);
    if (!isMatch) {
      // Fixed delay to prevent timing attacks
      await new Promise(resolve => setTimeout(resolve, 300));
      return res.status(401).json({ 
        error: 'Current password is incorrect' 
      });
    }

    // 3. Hash new password
    const saltRounds = 12;
    const newPasswordHash = await bcrypt.hash(newPassword, saltRounds);

    // 4. Update password in DB
    const updateResult = await db.query(
      "UPDATE users SET password_hash = ? WHERE id = ?",
      [newPasswordHash, userId]
    );

    if (!updateResult.success || updateResult.data.affectedRows === 0) {
      throw new Error('Password update failed');
    }

    // 5. CRITICAL: Revoke all active sessions
    await db.query(
      "UPDATE refresh_tokens SET revoked_at = NOW() WHERE user_id = ?",
      [userId]
    );

    // 6. Clear authentication cookies
    const clearOptions = getClearCookieOptions();
    res.clearCookie('accessToken', clearOptions);
    res.clearCookie('refreshToken', clearOptions);

    // 7. Return success with force logout instruction
    res.json({ 
      message: 'Password changed successfully. Please log in again with your new password.',
      forceLogout: true
    });
  } catch (err) {
    console.error(`Password change error for user ${userId}:`, err);
    res.status(500).json({ 
      error: process.env.NODE_ENV === 'production' 
        ? 'Internal server error' 
        : err.message 
    });
  }
};