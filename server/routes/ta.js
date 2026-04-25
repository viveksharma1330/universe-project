const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const User = require("../models/User");
const { verifyToken, verifyRole } = require("../middleware/authMiddleware");

/* MODEL */
const taSchema = new mongoose.Schema({
  studentUniqueID: String,
  subject: String,
  testName: String,
  maxMarks: Number,
  obtainedMarks: Number,
  date: { type: Date, default: Date.now }
});

const TA = mongoose.model("TA", taSchema);

/* ================= ADD TA ================= */
router.post(
  "/add",
  verifyToken,
  verifyRole("Teacher"),
  async (req, res) => {
    try {

      const {
        studentUniqueID,
        subject,
        testName,
        maxMarks,
        obtainedMarks
      } = req.body;

      const ta = new TA({
        studentUniqueID,
        subject,
        testName,
        maxMarks,
        obtainedMarks
      });

      await ta.save();

      res.json({ message: "TA added successfully" });

    } catch (err) {
      res.status(500).json({ message: "Server error" });
    }
  }
);

/* ================= STUDENT VIEW TA ================= */
router.get(
  "/student",
  verifyToken,
  verifyRole("Student"),
  async (req, res) => {
    try {

      // 🔥 EXACT SAME LOGIC AS MARKS
      const student = await User.findById(req.user.id);

      const data = await TA.find({
        studentUniqueID: student.uniqueID
      }).sort({ date: -1 });

      res.json(data);

    } catch (err) {
      res.status(500).json({ message: "Error fetching TA" });
    }
  }
);

module.exports = router;