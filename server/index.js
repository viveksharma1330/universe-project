const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const materialRoutes = require("./routes/material");

const teacherStatusRoutes = require("./routes/teacherStatus");
const marksRoutes = require("./routes/marks");
const taRoutes = require("./routes/ta");

require("dotenv").config();

const app = express();

/* =========================
   MIDDLEWARE
========================= */

app.use(express.json());
app.use(cors());

app.use("/api/teacher", teacherStatusRoutes);
app.use("/api/marks", marksRoutes);
app.use("/api/materials", materialRoutes);
app.use("/api/ta", taRoutes);
/* =========================
   FILE STORAGE
========================= */

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") cb(null, true);
    else cb(new Error("Only PDF files allowed"), false);
  }
});

app.use("/uploads", express.static("uploads"));

/* =========================
   ROUTES
========================= */

const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin");
const subjectRoutes = require("./routes/subject");
const assignmentRoutes = require("./routes/assignment");
const submissionRoutes = require("./routes/submission");
const attendanceRoutes = require("./routes/attendance");
const notificationRoutes = require("./routes/notification");
const messageRoutes = require("./routes/message");
const userRoutes = require("./routes/user");

/* =========================
   API ENDPOINTS
========================= */

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/attendance", attendanceRoutes);

/* ✅ FIXED */
app.use("/api/notifications", notificationRoutes);

app.use("/api/messages", messageRoutes);
app.use("/api/users", userRoutes);

/* =========================
   DATABASE
========================= */

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Connected to UniVerse Database!"))
.catch(err => console.log("Database Connection Error:", err));

/* =========================
   SERVER
========================= */

app.get("/", (req, res) => {
  res.send("UniVerse Server is Running and Connected!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});