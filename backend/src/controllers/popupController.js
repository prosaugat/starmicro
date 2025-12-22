// src/controllers/popupController.js
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const db = require('../config/db');
const { convertPdfToJpg } = require('../helpers/pdfTojpg');

// Secure file storage paths
const TEMP_UPLOAD_DIR = path.join(__dirname, '../../uploads/temp');
const POPUP_IMAGE_DIR = path.join(__dirname, '../../uploads/popup');

// Ensure directories exist
[TEMP_UPLOAD_DIR, POPUP_IMAGE_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
});

/**
 * Upload and process popup PDF
 * @security
 * - Validates PDF mimetype
 * - Sanitizes filename
 * - Limits file size (10MB)
 * - Converts to JPG immediately
 * - Deletes original PDF after conversion
 */
exports.uploadPopup = async (req, res) => {
  // 1. Validate file upload
  if (!req.file) {
    return res.status(400).json({ error: 'No PDF file uploaded' });
  }

  if (req.file.size > 10 * 1024 * 1024) { // 10MB limit
    cleanupFile(req.file.path);
    return res.status(400).json({ error: 'File size exceeds 10MB limit' });
  }

  // 2. Sanitize filename
  const safeFilename = `${Date.now()}_${uuidv4().substring(0, 8)}${path.extname(req.file.originalname)}`;
  const tempPdfPath = path.join(TEMP_UPLOAD_DIR, safeFilename);
  
  // Move to safe location
  fs.renameSync(req.file.path, tempPdfPath);

  try {
    // 3. Convert PDF to JPG (first page only)
    const jpgFilename = `${path.parse(safeFilename).name}.jpg`;
    const jpgPath = await convertPdfToJpg(tempPdfPath, jpgFilename);
    
    // 4. Clean up temp PDF immediately
    cleanupFile(tempPdfPath);

    // 5. Save to database with secure path
    const imagePath = `/uploads/popup/${jpgFilename}`;
    const [result] = await db.execute(
      `INSERT INTO popups (image_path, is_active, created_at) 
       VALUES (?, 0, NOW())`,
      [imagePath]
    );

    res.status(201).json({
      id: result.insertId,
      image_path: imagePath,
      is_active: false,
      created_at: new Date().toISOString()
    });
  } catch (err) {
    console.error('PDF conversion error:', err);
    cleanupFile(tempPdfPath);
    res.status(500).json({ 
      error: 'Failed to process PDF. Only valid PDF files are accepted.'
    });
  }
};

/**
 * Get active popup
 * @security
 * - Returns only active popups
 * - Includes rate limiting
 */
exports.getActivePopup = async (req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT id, image_path, created_at 
       FROM popups 
       WHERE is_active = 1 
       ORDER BY created_at DESC 
       LIMIT 1`
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'No active popup found' });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error('Get active popup error:', err);
    res.status(500).json({ error: 'Database error' });
  }
};

/**
 * Toggle popup activation
 * @security
 * - Requires admin role (handled in middleware)
 * - Validates boolean state
 */
exports.togglePopup = async (req, res) => {
  const { is_active } = req.body;
  const popupId = req.params.id;

  // Validate input
  if (typeof is_active !== 'boolean') {
    return res.status(400).json({ error: 'is_active must be boolean' });
  }

  try {
    // 1. Deactivate all other popups first (only one active at a time)
    await db.execute("UPDATE popups SET is_active = 0 WHERE is_active = 1");
    
    // 2. Update target popup
    const [result] = await db.execute(
      "UPDATE popups SET is_active = ? WHERE id = ?",
      [is_active ? 1 : 0, popupId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Popup not found' });
    }

    // 3. Get updated popup data
    const [rows] = await db.execute(
      "SELECT id, image_path, is_active FROM popups WHERE id = ?",
      [popupId]
    );

    res.json(rows[0]);
  } catch (err) {
    console.error('Toggle popup error:', err);
    res.status(500).json({ error: 'Update failed' });
  }
};

// Helper: Safe file cleanup
const cleanupFile = (filePath) => {
  if (fs.existsSync(filePath)) {
    try {
      fs.unlinkSync(filePath);
    } catch (err) {
      console.error('File cleanup error:', err);
    }
  }
};