const express = require("express");
const router = express.Router();

const StudyMaterial = require("../models/StudyMaterial");
const { verifyToken } = require("../middleware/authMiddleware");

const multer = require("multer");

/* =========================
   FILE STORAGE (PDF ONLY)
========================= */

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({
  storage: storage,
  fileFilter: function (req, file, cb) {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files allowed"), false);
    }
  }
});

/* =========================
   UPLOAD MATERIAL (1 PER USER PER SUBJECT)
========================= */

router.post("/upload", verifyToken, upload.single("file"), async (req, res) => {
  try {

    const { subject, title } = req.body;

    if (!subject || !title || !req.file) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const userID = req.user.id;

    const existing = await StudyMaterial.findOne({
      subject,
      uploadedBy: userID
    });

    if (existing) {
      existing.title = title;
      existing.file = req.file.filename;
      existing.createdAt = new Date();

      await existing.save();

      return res.json({
        message: "Material updated successfully"
      });
    }

    const newMaterial = new StudyMaterial({
      subject,
      title,
      file: req.file.filename,
      uploadedBy: userID,
      uploaderName: req.user.name,
      uploaderRole: req.user.role
    });

    await newMaterial.save();

    res.json({
      message: "Material uploaded successfully"
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

/* =========================
   GET MATERIAL BY SUBJECT
========================= */

router.get("/:subject", verifyToken, async (req, res) => {
  try {

    const materials = await StudyMaterial.find({
      subject: req.params.subject
    }).sort({ createdAt: -1 });

    res.json(materials);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

module.exports = router;