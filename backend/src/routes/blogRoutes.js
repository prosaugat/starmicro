// src/routes/blog.js
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const db = require("../config/db");

const router = express.Router();

// Upload setup
const BLOG_DIR = path.join(__dirname, "../../uploads/blogs");
if (!fs.existsSync(BLOG_DIR)) fs.mkdirSync(BLOG_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, BLOG_DIR),
  filename: (req, file, cb) => {
    const safe = `${Date.now()}_${Math.random().toString(36).substring(2, 10)}${path.extname(file.originalname)}`;
    cb(null, safe);
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) cb(null, true);
    else cb(new Error("Only images allowed for featured image"));
  },
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});



// === ADMIN ROUTES (protected by authMiddleware) ===

// POST: Create blog post
router.post("/", upload.single("featured_image"), async (req, res) => {
  try {
    const { title, excerpt, content, category = "General", status = "draft" } = req.body;
    if (!title || !content) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: "Title and content required" });
    }

    // Generate slug (e.g., "my-blog-title")
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const imageUrl = req.file ? `/uploads/blogs/${req.file.filename}` : null;

    const result = await db.query(
      `INSERT INTO blog_posts (title, slug, excerpt, content, featured_image, category, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [title, slug, excerpt || "", content, imageUrl, category, status]
    );

    if (!result.success) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(500).json({ error: result.error });
    }

    res.status(201).json({ id: result.data.insertId, slug, title });
  } catch (err) {
    if (req.file) fs.unlinkSync(req.file.path);
    res.status(500).json({ error: err.message });
  }
});

// PATCH: Update blog
router.patch("/:id", upload.single("featured_image"), async (req, res) => {
  try {
    const { title, excerpt, content, category, status } = req.body;
    const blogId = req.params.id;

    // Fetch current record for cleanup
    const current = await db.query("SELECT featured_image FROM blog_posts WHERE id = ?", [blogId]);
    if (!current.success || current.data.length === 0) {
      return res.status(404).json({ error: "Blog not found" });
    }

    const updates = [];
    const values = [];

    if (title !== undefined) {
      updates.push("title = ?");
      values.push(title);
      // Regenerate slug
      const newSlug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      updates.push("slug = ?");
      values.push(newSlug);
    }
    if (excerpt !== undefined) { updates.push("excerpt = ?"); values.push(excerpt); }
    if (content !== undefined) { updates.push("content = ?"); values.push(content); }
    if (category !== undefined) { updates.push("category = ?"); values.push(category); }
    if (status !== undefined) { updates.push("status = ?"); values.push(status); }

    if (req.file) {
      updates.push("featured_image = ?");
      values.push(`/uploads/blogs/${req.file.filename}`);

      // Delete old image
      const oldPath = path.join(__dirname, "..", "..", current.data[0].featured_image);
      if (current.data[0].featured_image && fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: "No fields to update" });
    }

    values.push(blogId);
    const result = await db.query(
      `UPDATE blog_posts SET ${updates.join(", ")} WHERE id = ?`,
      values
    );

    if (!result.success) return res.status(500).json({ error: result.error });
    if (result.data.affectedRows === 0) return res.status(404).json({ error: "Update failed" });

    res.json({ success: true });
  } catch (err) {
    if (req.file) fs.unlinkSync(req.file.path);
    res.status(500).json({ error: err.message });
  }
});

// DELETE: Remove blog
router.delete("/:id", async (req, res) => {
  try {
    const result = await db.query("SELECT featured_image FROM blog_posts WHERE id = ?", [req.params.id]);
    if (!result.success || result.data.length === 0) {
      return res.status(404).json({ error: "Blog not found" });
    }

    // Delete image
    if (result.data[0].featured_image) {
      const imgPath = path.join(__dirname, "..", "..", result.data[0].featured_image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    const delResult = await db.query("DELETE FROM blog_posts WHERE id = ?", [req.params.id]);
    if (!delResult.success) return res.status(500).json({ error: delResult.error });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
});

// GET: Admin list (all posts, including drafts)
router.get("/admin/list", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT id, title, slug, excerpt, content, featured_image, category, status, created_at FROM blog_posts ORDER BY created_at DESC"
    );
    if (!result.success) return res.status(500).json({ error: result.error });
    res.json(result.data);
  } catch (err) {
    res.status(500).json({ error: "Admin list error" });
  }
});

module.exports = router;