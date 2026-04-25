const express = require("express");
const router = express.Router();

const Assignment = require("../models/Assignment");
const User = require("../models/User"); // ✅ NEW

const { verifyToken, verifyRole } = require("../middleware/authMiddleware");

const multer = require("multer");

/* ==========================
   FILE UPLOAD CONFIG
========================== */

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

/* ==========================
   CREATE ASSIGNMENT (Teacher)
========================== */

router.post(
  "/create",
  verifyToken,
  verifyRole("Teacher"),
  upload.single("pdf"),
  async (req, res) => {
    try {

      const { title, description, deadline, subjectCode, className } = req.body; // ✅ NEW

      if (!className) {
        return res.status(400).json({ message: "Class is required" });
      }

      const teacherID = req.user.id;

      const newAssignment = new Assignment({
        title,
        description,
        deadline,
        subjectCode,
        className, // ✅ SAVE CLASS
        teacherID,
        pdf: req.file ? req.file.filename : null
      });

      await newAssignment.save();

      res.status(201).json({
        message: "Assignment uploaded successfully"
      });

    } catch (err) {
      res.status(500).json({
        error: err.message
      });
    }
  }
);


/* ==========================
   GET ASSIGNMENTS (Student - FILTERED)
========================== */

router.get(
  "/all",
  verifyToken,
  verifyRole("Student"),
  async (req, res) => {
    try {

      const student = await User.findById(req.user.id);

      const assignments = await Assignment.find({
        className: student.className   // 🔥 MAIN LOGIC
      }).sort({ createdAt: -1 });

      res.json(assignments);

    } catch (err) {
      res.status(500).json({
        error: err.message
      });
    }
  }
);


/* ==========================
   GET TEACHER ASSIGNMENTS
========================== */

router.get(
  "/teacher",
  verifyToken,
  verifyRole("Teacher"),
  async (req, res) => {
    try {

      const assignments = await Assignment.find({
        teacherID: req.user.id
      }).sort({ createdAt: -1 });

      res.json(assignments);

    } catch (err) {
      res.status(500).json({
        error: err.message
      });
    }
  }
);

module.exports = router;