const express = require("express");
const router = express.Router();

const Notification = require("../models/Notification");
const { verifyToken, verifyRole } = require("../middleware/authMiddleware");

/* =========================
   SEND (TEACHER)
========================= */
router.post("/", verifyToken, verifyRole("Teacher"), async (req, res) => {
  try {

    const { message, targetType, targetValue } = req.body;

    const newNotification = new Notification({
      message,
      targetType,
      targetValue,
      senderID: req.user.id
    });

    await newNotification.save();

    res.json({ message: "Notification sent" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   GET (STUDENT FILTER)
========================= */
router.get("/", verifyToken, async (req, res) => {
  try {

    let filter = {};

    if (req.user.role === "Student") {
      filter = {
        $or: [
          { targetType: "all" },
          { targetValue: req.user.className }
        ]
      };
    }

    const notifications = await Notification.find(filter)
      .populate("senderID", "name uniqueID")
      .sort({ createdAt: -1 });

    res.json(notifications);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;