// src/routes/dashboardRoutes.js
const express = require("express");
const db = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// 📊 GET /api/dashboard/stats
router.get("/stats", authMiddleware, async (req, res) => {
    try {
            const [blogs, claims, downloads, messages, popups] = await Promise.all([
            db.query("SELECT COUNT(*) AS total FROM blog_posts WHERE status = 'published'"),
            db.query("SELECT COUNT(*) AS total FROM claims"),
            db.query("SELECT COUNT(*) AS total FROM download_files"),
            db.query("SELECT COUNT(*) AS total FROM messages"),
            db.query("SELECT COUNT(*) AS total FROM popups WHERE is_active = 1")
        ]);

        res.json({
            totalClaims: claims.data[0]?.total || 0,
            blogPosts: blogs.data[0]?.total || 0,
            downloads: downloads.data[0]?.total || 0,
            totalMessages: messages.data[0]?.total || 0,
            activePopups: popups.data[0]?.total || 0
        });
    } catch (err) {
        console.error("Dashboard stats error:", err);
        res.status(500).json({ error: "Failed to fetch stats" });
    }
});
//get email activity
router.get("/email-activity", authMiddleware, async (req, res) => {
  try {
    const activities = [];

    // Fetch recent claims
    const claims = await db.query(`
      SELECT policy_number, insured_name, insurance_type, incident_datetime, incident_place, loss_description, created_at
      FROM claims
      ORDER BY created_at DESC
      LIMIT 5
    `);

    claims.data.forEach(c => {
      const timeStr = timeAgo(c.created_at); // e.g., "43 minutes ago"
      const msg = `${c.insured_name} requested a ${c.insurance_type} claim for an incident at ${c.incident_place} on ${new Date(c.incident_datetime).toLocaleString()}`;
      
      activities.push({
        id: `claim-${c.policy_number}`,
        msg: msg,
        time: timeStr,
        type: 'claim'
      });
    });

    // Fetch recent messages
    const messages = await db.query(`
      SELECT id, first_name, last_name, email, contact_number, created_at
      FROM messages
      ORDER BY created_at DESC
      LIMIT 5
    `);

    messages.data.forEach(m => {
      const timeStr = timeAgo(m.created_at);
      const fullName = `${m.first_name} ${m.last_name}`.trim();
      const msg = `${fullName} sent a message via contact form`;
      
      activities.push({
        id: `message-${m.id}`,
        msg: msg,
        time: timeStr,
        type: 'message'
      });
    });

    // Sort by recency (newest first)
    activities.sort((a, b) => {
      // Convert time strings back to Date for comparison
      const dateA = new Date(a.time.replace(' ago', '').replace('just now', '0 seconds'));
      const dateB = new Date(b.time.replace(' ago', '').replace('just now', '0 seconds'));
      return dateB - dateA;
    });

    res.json(activities.slice(0, 10)); // Top 10

  } catch (err) {
    console.error("Email Activity feed error:", err);
    res.status(500).json({ error: "Failed to fetch email activity" });
  }
});

//  GET /api/dashboard/activity
router.get("/activity", authMiddleware, async (req, res) => {
    try {
        const activities = [];

        // Get recent blog posts (last 7 days)
        const blogs = await db.query(`
      SELECT title, created_at 
      FROM blog_posts 
      WHERE status = 'published' 
      ORDER BY created_at DESC 
      LIMIT 3
    `);
        blogs.data.forEach(b => {
            activities.push({
                id: `blog-${b.title}`,
                msg: `Blog published: ${b.title}`,
                time: timeAgo(b.created_at),
                type: 'blog'
            });
        });

        // Get recent downloads
        const downloads = await db.query(`
      SELECT title, created_at 
      FROM download_files 
      ORDER BY created_at DESC 
      LIMIT 3
    `);
        downloads.data.forEach(d => {
            activities.push({
                id: `dl-${d.title}`,
                msg: `New download: ${d.title}`,
                time: timeAgo(d.created_at),
                type: 'download'
            });
        });

        // Get recent popups
        const popups = await db.query(`
      SELECT title, created_at 
      FROM popups 
      ORDER BY created_at DESC 
      LIMIT 2
    `);
        popups.data.forEach(p => {
            activities.push({
                id: `popup-${p.title}`,
                msg: `Popup created: ${p.title}`,
                time: timeAgo(p.created_at),
                type: 'popup'
            });
        });

        // Sort by recency (newest first)
        activities.sort((a, b) => {
            const timeA = new Date(a.time.replace(' ago', '').replace('just now', '0 seconds'));
            const timeB = new Date(b.time.replace(' ago', '').replace('just now', '0 seconds'));
            return timeB - timeA;
        });

        res.json(activities.slice(0, 10)); // Return top 5
    } catch (err) {
        console.error("Activity feed error:", err);
        res.status(500).json({ error: "Failed to fetch activity" });
    }
});

// Helper: convert date to "2 hours ago"
function timeAgo(date) {
    const now = new Date();
    const then = new Date(date);
    const seconds = Math.floor((now - then) / 1000);

    if (seconds < 30) return "just now";
    if (seconds < 60) return `${seconds} seconds ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days} day${days !== 1 ? 's' : ''} ago`;
    const months = Math.floor(days / 30);
    if (months < 12) return `${months} month${months !== 1 ? 's' : ''} ago`;
    const years = Math.floor(months / 12);
    return `${years} year${years !== 1 ? 's' : ''} ago`;
}

module.exports = router;