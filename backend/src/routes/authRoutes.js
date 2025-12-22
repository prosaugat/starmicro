// src/routes/authRoutes.js
const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../config/db");
const { generateAccessToken, generateRefreshToken } = require("../helpers/jwt");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middleware/authMiddleware");
const validatePassword = require("../helpers/passwordValidator");

const router = express.Router();



// Consistent clear options
const clearCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  domain: process.env.NODE_ENV === "production" ? ".yourdomain.com" : "localhost"
};

/* -----------------------------------
   REGISTER (unchanged)
----------------------------------- */
router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (!validatePassword(password)) {
    return res.status(400).json({
      message:
        "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character",
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await db.query(
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
      [username, email, hashedPassword]
    );

    if (!result.success) {
      if (result.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ message: "Username or email already exists" });
      }
      return res.status(500).json({ message: "Database error" });
    }

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* -----------------------------------
   LOGIN (added explicit success response)
----------------------------------- */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await db.query("SELECT * FROM users WHERE email = ?", [email]);

    if (!result.success || result.data.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = result.data[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // 🔑 Return tokens in response body (not cookies)
    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      },
      tokens: {
        accessToken,
        refreshToken
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* -----------------------------------
   REFRESH TOKEN (unchanged)
----------------------------------- */
router.post("/refresh", async (req, res) => {
  const { refreshToken } = req.body; // Get from JSON body

  if (!refreshToken) {
    return res.status(401).json({ message: "Refresh token missing" });
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const result = await db.query("SELECT * FROM users WHERE id = ?", [decoded.id]);

    if (!result.success || result.data.length === 0) {
      return res.status(401).json({ message: "User not found" });
    }

    const user = result.data[0];
    const newAccessToken = generateAccessToken(user);

    res.json({
      message: "Token refreshed",
      accessToken: newAccessToken
    });
  } catch (err) {
    console.error("Refresh token error:", err);
    return res.status(403).json({ message: "Invalid refresh token" });
  }
});

/* -----------------------------------
   UPDATE PASSWORD 
----------------------------------- */
router.put("/update-credentials", authMiddleware, async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const userId = req.user.id;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ message: "Current and new password required" });
  }

  try {
    const userResult = await db.query("SELECT password FROM users WHERE id = ?", [userId]);
    if (!userResult.success || userResult.data.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = userResult.data[0];
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Current password incorrect" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const updateResult = await db.query("UPDATE users SET password = ? WHERE id = ?", [hashedPassword, userId]);

    if (!updateResult.success || updateResult.data.affectedRows === 0) {
      return res.status(500).json({ message: "Password update failed" });
    }

    // 🔑 Just tell frontend to re-login (no cookies to clear)
    res.json({
      message: "Password updated. Please log in again with your new password.",
      requireReLogin: true
    });
  } catch (err) {
    console.error("Password update error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* -----------------------------------
   Get Users
----------------------------------- */
router.get('/users', authMiddleware, async (req, res) => {
  try {
    const result = await db.query(
      "SELECT id,username,email,role,created_at from users ORDER BY created_at ASC"
    );
    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }
    res.json(result.data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
})
/* -----------------------------------
   UPDATE USER (username/email)
----------------------------------- */
router.patch("/users/:id", authMiddleware, async (req, res) => {
  const userId = parseInt(req.params.id);
  const { username, email } = req.body;

  // Validate ID
  if (isNaN(userId) || userId <= 0) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  // At least one field to update
  if (!username && !email) {
    return res.status(400).json({ message: "Username or email is required" });
  }

  try {
    // Check if user exists
    const userCheck = await db.query("SELECT id FROM users WHERE id = ?", [userId]);
    if (!userCheck.success || userCheck.data.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const updates = [];
    const values = [];

    if (username !== undefined) {
      if (typeof username !== 'string' || username.trim().length < 1) {
        return res.status(400).json({ message: "Valid username required" });
      }
      updates.push("username = ?");
      values.push(username.trim());
    }

    if (email !== undefined) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Valid email required" });
      }
      updates.push("email = ?");
      values.push(email.trim());
    }

    values.push(userId);
    const result = await db.query(
      `UPDATE users SET ${updates.join(", ")} WHERE id = ?`,
      values
    );

    if (!result.success || result.data.affectedRows === 0) {
      return res.status(500).json({ message: "Update failed" });
    }

    res.json({ success: true, message: "User updated" });
  } catch (err) {
    console.error("User update error:", err);
    res.status(500).json({ message: "Server error" });
  }
});
/* -----------------------------------
  USER
----------------------------------- */
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await db.query(
      "SELECT id, username, email, role FROM users WHERE id = ?",
      [req.user.id]
    );
    if (!user.data || user.data.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user.data[0]); // Returns { id, username, email, role }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

/* -----------------------------------
   DELETE USER
----------------------------------- */
router.delete("/users/:id", authMiddleware, async (req, res) => {
  const userId = parseInt(req.params.id);

  if (isNaN(userId) || userId <= 0) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  try {
    // Prevent self-deletion (optional but recommended)
    if (req.user.id === userId) {
      return res.status(400).json({ message: "You cannot delete your own account" });
    }

    const result = await db.query("DELETE FROM users WHERE id = ?", [userId]);

    if (!result.success) {
      return res.status(500).json({ message: "Database error" });
    }

    if (result.data.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ success: true, message: "User deleted" });
  } catch (err) {
    console.error("User delete error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* -----------------------------------
   LOGOUT (unchanged)
----------------------------------- */
router.post("/logout", (req, res) => {
  res.clearCookie("accessToken", clearCookieOptions);
  res.clearCookie("refreshToken", clearCookieOptions);
  res.json({ message: "Logged out successfully" });
});

module.exports = router;