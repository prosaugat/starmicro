// src/routes/messageRoutes.js
const express = require("express");
const db = require("../config/db");
const transporter = require("../config/mailer");

const router = express.Router();

router.post("/message", async (req, res) => {
  try {
    const { first_name, last_name, email, contact_number, message } = req.body;

    if (!first_name || !last_name || !email || !contact_number || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }

    //  Save message to DB
    const insertSql = `
      INSERT INTO messages
      (first_name, last_name, email, contact_number, message, email_status)
      VALUES (?, ?, ?, ?, ?, 'pending')
    `;

    const result = await db.query(insertSql, [
      first_name,
      last_name,
      email,
      contact_number,
      message,
    ]);

    if (!result.success) {
      throw new Error(result.error);
    }

    const messageId = result.data.insertId;

    //  Send email (WAIT for it)
    await transporter.sendMail({
      from: `"Website Contact" <${process.env.MAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: "New Contact Message",
      html: `
        <h3>New Contact Message</h3>
        <p><b>Name:</b> ${first_name} ${last_name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${contact_number}</p>
        <p><b>Message:</b> ${message}</p>
      `,
    });

    //  Update status → sent
    await db.query(
      `UPDATE messages SET email_status='sent', email_sent_at=NOW() WHERE id=?`,
      [messageId]
    );

    res.status(201).json({
      success: true,
      message: "Message received and email sent",
      id: messageId,
    });
  } catch (err) {
    console.error("Message route error:", err);

    // Best effort logging
    if (req.body?.email) {
      await db.query(
        `UPDATE messages SET email_status='failed', email_error=? WHERE email=?`,
        [err.message.substring(0, 500), req.body.email]
      );
    }

    res.status(500).json({ error: "Failed to process message" });
  }
});

module.exports = router;
