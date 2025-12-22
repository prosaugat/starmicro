// src/routes/popupRoutes.js
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const db = require("../config/db");

const router = express.Router();

// Ensure upload directories exist
const POPUP_DIR = path.join(__dirname, "../../uploads/popup");
if (!fs.existsSync(POPUP_DIR)) {
  fs.mkdirSync(POPUP_DIR, { recursive: true });
}

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, POPUP_DIR);
  },
  filename: (req, file, cb) => {
    const safeName = `${Date.now()}_${Math.random().toString(36).substring(2, 10)}${path.extname(file.originalname)}`;
    cb(null, safeName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    // Only allow images
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files allowed (JPG, PNG, GIF)"));
    }
  }
});


// GET: Fetch all popups (admin only)
router.get("/all", async (req, res) => {
  try {
    const result = await db.query(
      `SELECT id, title, image_url, is_active, priority, created_at 
       FROM popups 
       ORDER BY priority DESC, created_at DESC`
    );
    
    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }
    
    res.json(result.data);
  } catch (err) {
    console.error("Fetch popups error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// POST: Upload image directly (no PDF conversion)
router.post("/upload-popup", upload.single("image"), async (req, res) => {
  try {
    // Validate file upload
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    const { title, priority = 0 } = req.body;
    if (!title || title.trim().length < 1) {
      // Clean up uploaded file on validation error
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(400).json({ error: "Valid title is required" });
    }

    // Save to database
    const imageUrl = `/uploads/popup/${req.file.filename}`;
    const sanitizedTitle = title.trim().substring(0, 255);
    const numericPriority = Math.max(0, Math.min(100, parseInt(priority) || 0));

    const result = await db.query(
      `INSERT INTO popups (title, image_url, is_active, priority) 
       VALUES (?, ?, ?, ?)`,
      [sanitizedTitle, imageUrl, 0, numericPriority]
    );

    if (!result.success) {
      // Clean up file on DB error
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(500).json({ error: result.error });
    }

    res.status(201).json({
      id: result.data.insertId,
      title: sanitizedTitle,
      image_url: imageUrl,
      is_active: 0,
      priority: numericPriority,
      created_at: new Date().toISOString()
    });
  } catch (err) {
    console.error("Image upload error:", err);
    
    // Cleanup on error
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({ 
      error: err.message || "Failed to upload image"
    });
  }
});

// PATCH: Update popup
router.patch("/:id", async (req, res) => {
  const { is_active, priority, title } = req.body;
  const popupId = parseInt(req.params.id);

  if (isNaN(popupId) || popupId <= 0) {
    return res.status(400).json({ error: "Invalid popup ID" });
  }

  const updates = [];
  const values = [];

  if (is_active !== undefined) {
    if (is_active !== 0 && is_active !== 1) {
      return res.status(400).json({ error: "is_active must be 0 or 1" });
    }
    updates.push("is_active = ?");
    values.push(is_active);
  }

  if (priority !== undefined) {
    const numPriority = parseInt(priority);
    if (isNaN(numPriority) || numPriority < 0 || numPriority > 100) {
      return res.status(400).json({ error: "priority must be 0-100" });
    }
    updates.push("priority = ?");
    values.push(numPriority);
  }

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length < 1) {
      return res.status(400).json({ error: "valid title required" });
    }
    updates.push("title = ?");
    values.push(title.trim().substring(0, 255));
  }

  if (updates.length === 0) {
    return res.status(400).json({ error: "No valid fields to update" });
  }

  try {
  

    values.push(popupId);
    const result = await db.query(
      `UPDATE popups SET ${updates.join(", ")} WHERE id = ?`,
      values
    );

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    if (result.data.affectedRows === 0) {
      return res.status(404).json({ error: "Popup not found" });
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ error: "Update failed" });
  }
});

// DELETE: Remove popup
router.delete("/:id", async (req, res) => {
  const popupId = parseInt(req.params.id);

  if (isNaN(popupId) || popupId <= 0) {
    return res.status(400).json({ error: "Invalid popup ID" });
  }

  try {
    const selectResult = await db.query(
      "SELECT image_url FROM popups WHERE id = ?", 
      [popupId]
    );

    if (!selectResult.success) {
      return res.status(500).json({ error: selectResult.error });
    }

    if (selectResult.data.length === 0) {
      return res.status(404).json({ error: "Popup not found" });
    }

    // Delete image file
    const imagePath = path.join(__dirname, "..", "..", selectResult.data[0].image_url);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    const deleteResult = await db.query("DELETE FROM popups WHERE id = ?", [popupId]);
    if (!deleteResult.success) {
      return res.status(500).json({ error: deleteResult.error });
    }

    if (deleteResult.data.affectedRows === 0) {
      return res.status(404).json({ error: "Popup not found" });
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ error: "Delete failed" });
  }
});

module.exports = router;