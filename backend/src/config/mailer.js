const nodemailer = require("nodemailer");
require("dotenv").config();
const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: 587,
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS
  },
  // ADD THESE CRITICAL SETTINGS:
  connectionTimeout: 10000, // 10 seconds
  greetingTimeout: 10000,   // 10 seconds
  socketTimeout: 15000,     // 15 seconds
  pool: true,               // Enable connection pooling
  maxConnections: 5,
  maxMessages: 100
});

// 👇 Test mailer on startup
transporter.verify((error, success) => {
  if (error) {
    console.error(" Mailer verification FAILED:", error);
  } else {
    console.log(" Mailer is ready. Using:", process.env.MAIL_USER);
  }
});
module.exports = transporter;
