const express = require("express");
const db = require("../config/db");

const router = express.Router();

// Get email delivery status for a specific message
router.get("/email-status/:id", async (req, res) => {
  const { id } = req.params;
  
  try {
    const sql = "SELECT email_status, email_error, email_sent_at FROM messages WHERE id = ?";
    const [rows] = await db.query(sql, [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: "Message not found" });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error("Error fetching email status:", error);
    res.status(500).json({ error: "Failed to fetch email status" });
  }
});

// Get summary of email delivery stats
router.get("/email-stats", async (req, res) => {
  try {
    const sql = `
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN email_status = 'sent' THEN 1 ELSE 0 END) as sent,
        SUM(CASE WHEN email_status = 'failed' THEN 1 ELSE 0 END) as failed,
        SUM(CASE WHEN email_status = 'pending' THEN 1 ELSE 0 END) as pending
      FROM messages
    `;
    const [rows] = await db.query(sql);
    
    res.json(rows[0]);
  } catch (error) {
    console.error("Error fetching email stats:", error);
    res.status(500).json({ error: "Failed to fetch email stats" });
  }
});

module.exports = router;