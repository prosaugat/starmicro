const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const db = require("../config/db");
const { error } = require("console");

const router = express.Router();

const DOWNLOAD_DIR = path.join(__dirname, "../../uploads/downloads");
if (fs.existsSync(DOWNLOAD_DIR)) {
    fs.mkdirSync(DOWNLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, DOWNLOAD_DIR);
    },
    filename: (req, file, cb) => {
        const safeName = `${Date.now()}_${Math.random().toString(36).substring(2, 10)}${path.extname(file.originalname)}`;
        cb(null, safeName);
    }
});

const upload = multer({
    storage, limits: {
        fileSize: 20 * 1021 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype === "application/pdf") {
            cb(null, true);
        } else {
            cb(new Error("only pdf files allowed"));
        }
    }
});

//post
router.post("/upload", upload.single("pdf"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No pdf Founded" });
        }
        const { title } = req.body;
        if (!title?.trim()) {
            fs.unlinkSync(req.file.path);
            return res.status(400).json({ error: "Title is required" });
        }
        const filePath = `/uploads/downloads/${req.file.filename}`;
        const result = await db.query(
            "INSERT INTO download_files(title,file_path) VALUES(?,?)",
            [title.trim().substring(0, 255), filePath]
        );
        if (!result.success) {
            fs.unlinkSync(req.file.path);
            return res.status(500).json({ error: result.error });
        }
        res.status(200).json({
            id: result.data.insertId,
            title: title.trim(),
            file_path: filePath,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        });
    } catch (err) {
        console.error("upload Error:", err);
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        res.status(500).json({ error: "Upload failed" });
    }
});

// GET all downloads
router.get("/list", async (req, res) => {
  try {
    // Query params with defaults
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    // Get total count
    const countResult = await db.query(
      "SELECT COUNT(*) AS total FROM download_files"
    );

    if (!countResult.success) {
      return res.status(500).json({ error: countResult.error });
    }

    const totalRecords = countResult.data[0].total;
    const totalPages = Math.ceil(totalRecords / limit);

    // Fetch paginated data
    const result = await db.query(
      `SELECT id, title, file_path, created_at
       FROM download_files
       ORDER BY created_at DESC
       LIMIT ? OFFSET ?`,
      [limit, offset]
    );

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    res.json({
      data: result.data,
      pagination: {
        totalRecords,
        totalPages,
        currentPage: page,
        limit
      }
    });

  } catch (err) {
    res.status(500).json({ error: "Failed to fetch files" });
  }
});





// GET: Download file (public)
router.get("/file/:filename",(req,res)=>{
    const {filename}=req.params;
    const filePath=path.join(__dirname,"../../upload/downloads",filename);

    if(!filename.match(/^[a-zA-Z0-9._-]+\.pdf$/)){
        return res.status(400).json({error:"Invalid file "});
    }
    if(!fs.existsSync(filePath)){
        return res.status(404).json({error:"File not found"});
    }
    res.download(filePath,(err)=>{
        if(err){
            console.error("download error",err);
            res.status(500).json({error:"Download failed"});
        }
    })

});

// DELETE: Remove download file
router.delete("/:id", async (req, res) => {
  const fileId = parseInt(req.params.id);

  if (isNaN(fileId) || fileId <= 0) {
    return res.status(400).json({ error: "Invalid file ID" });
  }

  try {
    // Fetch file record first
    const selectResult = await db.query(
      "SELECT file_path FROM download_files WHERE id = ?", 
      [fileId]
    );

    if (!selectResult.success) {
      return res.status(500).json({ error: selectResult.error });
    }

    if (selectResult.data.length === 0) {
      return res.status(404).json({ error: "File not found" });
    }

    // Delete file from disk
    const filePath = path.join(__dirname, "..", "..", selectResult.data[0].file_path);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Delete from DB
    const deleteResult = await db.query("DELETE FROM download_files WHERE id = ?", [fileId]);
    if (!deleteResult.success) {
      return res.status(500).json({ error: deleteResult.error });
    }

    if (deleteResult.data.affectedRows === 0) {
      return res.status(404).json({ error: "File not found" });
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ error: "Delete failed" });
  }
});

module.exports=router;
