// src/routes/claimRoutes.js
const express = require("express");
const db = require("../config/db");
const upload = require("../middleware/uploadMemory");
const transporter = require("../config/mailer");
const { body, validationResult } = require("express-validator");

const router = express.Router();

// Validation middleware
const validateClaim = [
  body("policy_number").notEmpty(),
  body("insured_name").notEmpty(),
  body("contact_number").notEmpty(),
  body("email").isEmail(),
  body("insurance_type").notEmpty(),
  body("incident_datetime").isISO8601(),
  body("incident_place").notEmpty(),
  body("loss_description").notEmpty(),
];

router.post(
  "/claim",
  upload.single("attachment"),
  validateClaim,
  async (req, res) => {
    try {
      //  Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const {
        policy_number,
        insured_name,
        contact_number,
        email,
        insurance_type,
        incident_datetime,
        incident_place,
        loss_description,
      } = req.body;

      //  Insert claim into DB (FIXED)
      const insertSql = `
        INSERT INTO claims
        (policy_number, insured_name, contact_number, email, insurance_type, incident_datetime, incident_place, loss_description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const result = await db.query(insertSql, [
        policy_number,
        insured_name,
        contact_number,
        email,
        insurance_type,
        incident_datetime,
        incident_place,
        loss_description,
      ]);

      if (!result.success) {
        throw new Error(result.error);
      }

      //  Prepare attachment
      const attachments = req.file
        ? [
            {
              filename: req.file.originalname,
              content: req.file.buffer,
            },
          ]
        : [];

      //  Send email (AWAITED)
      await transporter.sendMail({
        from: `"Claim Notification" <${process.env.MAIL_USER}>`,
        to: process.env.ADMIN_EMAIL,
        subject: "New Claim Intimation",
        html: `
          <h3>New Claim Submitted</h3>
          <p><b>Policy No:</b> ${policy_number}</p>
          <p><b>Insured:</b> ${insured_name}</p>
          <p><b>Contact:</b> ${contact_number}</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Insurance Type:</b> ${insurance_type}</p>
          <p><b>Date & Time:</b> ${incident_datetime}</p>
          <p><b>Place:</b> ${incident_place}</p>
          <p><b>Description:</b> ${loss_description}</p>
        `,
        attachments,
      });

      res.status(201).json({ success: true, message: "Claim submitted successfully" });
    } catch (err) {
      console.error("Claim submission error:", err);
      res.status(500).json({ error: "Failed to submit claim" });
    }
  }
);

module.exports = router;
