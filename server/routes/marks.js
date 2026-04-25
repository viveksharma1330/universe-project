const express = require("express");
const router = express.Router();

const Marks = require("../models/Marks");
const User = require("../models/User");

const { verifyToken, verifyRole } = require("../middleware/authMiddleware");

/* =========================
   TEACHER ADD / UPDATE MARKS
========================= */

router.post(
  "/add",
  verifyToken,
  verifyRole("Teacher"),
  async (req, res) => {
    try {

      const {
        studentUniqueID,
        subject,
        totalWritten,
        obtainedWritten,
        totalPractical,
        obtainedPractical,
        assignmentMarks,
        attendanceMarks
      } = req.body;

      /* VALIDATION */

      if (!studentUniqueID || !subject) {
        return res.status(400).json({ message: "Student ID and Subject required" });
      }

      /* CHECK STUDENT */

      const student = await User.findOne({ uniqueID: studentUniqueID });

      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }

      /* CHECK EXISTING */

      const existing = await Marks.findOne({
        studentID: studentUniqueID,
        subject,
        teacherID: req.user.id
      });

      if (existing) {

        existing.totalWritten = Number(totalWritten) || 0;
        existing.obtainedWritten = Number(obtainedWritten) || 0;

        existing.totalPractical = Number(totalPractical) || 0;
        existing.obtainedPractical = Number(obtainedPractical) || 0;

        existing.assignmentMarks = Number(assignmentMarks) || 0;
        existing.attendanceMarks = Number(attendanceMarks) || 0;

        await existing.save();

        return res.json({ message: "Marks updated successfully" });
      }

      /* CREATE NEW */

      const newMarks = new Marks({
        studentID: studentUniqueID,
        subject,

        totalWritten: Number(totalWritten) || 0,
        obtainedWritten: Number(obtainedWritten) || 0,

        totalPractical: Number(totalPractical) || 0,
        obtainedPractical: Number(obtainedPractical) || 0,

        assignmentMarks: Number(assignmentMarks) || 0,
        attendanceMarks: Number(attendanceMarks) || 0,

        teacherID: req.user.id
      });

      await newMarks.save();

      res.json({ message: "Marks added successfully" });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);


/* =========================
   STUDENT VIEW MARKS
========================= */

router.get(
  "/student",
  verifyToken,
  verifyRole("Student"),
  async (req, res) => {
    try {

      const student = await User.findById(req.user.id);

      const data = await Marks.find({
        studentID: student.uniqueID
      }).sort({ createdAt: -1 });

      res.json(data);

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);


/* =========================
   TEACHER VIEW MARKS
========================= */

router.get(
  "/teacher",
  verifyToken,
  verifyRole("Teacher"),
  async (req, res) => {
    try {

      const data = await Marks.find({
        teacherID: req.user.id
      }).sort({ createdAt: -1 });

      res.json(data);

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;