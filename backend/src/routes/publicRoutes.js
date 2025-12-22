//publicRoute.js
const express = require("express");
const db = require("../config/db");
const router = express.Router();
// GET: List all downloadable files (public)
router.get("/download", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT id, title, file_path, created_at FROM download_files ORDER BY created_at ASC"
    );

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    res.json(result.data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch files" });
  }
});

router.get("/blog", async (req, res) => {
  try {
    const { q, category, exclude, limit } = req.query;

    let sql = `
      SELECT id, title, slug, featured_image, category, created_at
      FROM blog_posts
      WHERE status = 'published'
    `;

    const params = [];

    // Search
    if (q) {
      sql += " AND (title LIKE ? OR content LIKE ?)";
      params.push(`%${q}%`, `%${q}%`);
    }

    // Filter by category
    if (category) {
      sql += " AND category = ?";
      params.push(category);
    }

    // Exclude current post
    if (exclude) {
      sql += " AND id != ?";
      params.push(exclude);
    }

    sql += " ORDER BY created_at DESC";

    // Optional limit (default use-case: related posts)
    if (limit) {
      sql += " LIMIT ?";
      params.push(Number(limit));
    }

    const result = await db.query(sql, params);

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    res.json(result.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch blogs" });
  }
});


// GET: Single blog by slug
router.get("/blog/:slug", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT id, title, slug, excerpt, content, featured_image, category, created_at FROM blog_posts WHERE slug = ? AND status = 'published'",
      [req.params.slug]
    );

    if (!result.success) return res.status(500).json({ error: result.error });
    if (result.data.length === 0) return res.status(404).json({ error: "Blog not found" });
    res.json(result.data[0]);
  } catch (err) {
    res.status(500).json({ error: "Blog fetch error" });
  }
});



// GET: Latest active popup (public)
// GET /popup → for frontend modal
router.get("/popup", async (req, res) => {
  try {
    const result = await db.query(
      `SELECT id, title, image_url, is_active, priority, created_at 
       FROM popups 
       WHERE is_active = 1 
       ORDER BY priority DESC, created_at DESC`
    );
    
    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }
    
    // ✅ Return array (even if empty)
    res.json(result.data); // NOT result.data[0]
  } catch (err) {
    console.error("Get active popups error:", err);
    res.status(500).json({ error: "Failed to load notices" }); // Generic message
  }
});

module.exports=router;