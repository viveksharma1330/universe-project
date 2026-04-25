   const express = require("express");
   const router = express.Router();

   const Submission = require("../models/Submission");
   const Assignment = require("../models/Assignment");

   const { verifyToken, verifyRole } = require("../middleware/authMiddleware");

   const multer = require("multer");

   /* =========================
      FILE UPLOAD CONFIG
   ========================= */

   const storage = multer.diskStorage({
   destination: function (req, file, cb) {
      cb(null, "uploads/");
   },
   filename: function (req, file, cb) {
      cb(null, Date.now() + "-" + file.originalname);
   }
   });

   const upload = multer({ storage });

   /* =========================
      STUDENT SUBMIT ASSIGNMENT
   ========================= */

   router.post(
  "/submit",
  verifyToken,
  verifyRole("Student"),
  upload.single("file"),
  async (req, res) => {
    try {

      const { assignmentID } = req.body;

      if (!assignmentID || !req.file) {
        return res.status(400).json({
          message: "Assignment ID and file are required"
        });
      }

      const studentID = req.user.id;

      /* 🔥 CHECK IF ALREADY SUBMITTED */

      const existing = await Submission.findOne({
        assignmentID,
        studentID
      });

      if (existing) {

        /* 🔁 UPDATE EXISTING (RE-SUBMIT) */

        existing.file = req.file.filename;
        existing.submittedAt = new Date();

        await existing.save();

        return res.json({
          message: "Assignment re-submitted successfully (updated)"
        });
      }

      /* ✅ FIRST TIME SUBMISSION */

      const newSubmission = new Submission({
        assignmentID,
        studentID,
        file: req.file.filename
      });

      await newSubmission.save();

      res.json({
        message: "Assignment submitted successfully"
      });

    } catch (err) {
      res.status(500).json({
        error: err.message
      });
    }
  }
);
/* =========================
   STUDENT VIEW SUBMISSIONS
========================= */

router.get(
  "/student",
  verifyToken,
  verifyRole("Student"),
  async (req, res) => {
    try {

      const submissions = await Submission.find({
        studentID: req.user.id
      })
        .populate("assignmentID", "title subjectCode")
        .sort({ submittedAt: -1 });

      res.json(submissions);

    } catch (err) {
      res.status(500).json({
        error: err.message
      });
    }
  }
);


   /* =========================
      TEACHER VIEW SUBMISSIONS
   ========================= */
router.get(
  "/teacher",
  verifyToken,
  verifyRole("Teacher"),
  async (req, res) => {
    try {

      const teacherID = String(req.user.id); // ✅ FIX

      /* Get teacher's assignments */

      const assignments = await Assignment.find({
        teacherID: teacherID   // ✅ FIX
      });

      if (assignments.length === 0) {
        return res.json([]);
      }

      const assignmentIDs = assignments.map(a => a._id);

      /* Get submissions */

      const submissions = await Submission.find({
        assignmentID: { $in: assignmentIDs }
      })
        .populate("studentID", "name uniqueID className")
        .populate("assignmentID", "title subjectCode")
        .sort({ submittedAt: -1 });

      res.json(submissions);

    } catch (err) {
      res.status(500).json({
        error: err.message
      });
    }
  }
);
/* =========================
   UPDATE SUBMISSION STATUS
========================= */

router.put(
  "/status/:id",
  verifyToken,
  verifyRole("Teacher"),
  async (req, res) => {
    try {

      const { status } = req.body;

      if (!status) {
        return res.status(400).json({ message: "Status is required" });
      }

      const submission = await Submission.findById(req.params.id);

      if (!submission) {
        return res.status(404).json({ message: "Submission not found" });
      }

      submission.status = status;

      await submission.save();

      res.json({
        message: "Status updated successfully",
        submission
      });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

   module.exports = router;