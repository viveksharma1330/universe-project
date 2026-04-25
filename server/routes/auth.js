const express = require("express");
const router = express.Router();

const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* ==========================
   REGISTER
========================== */

router.post("/register", async (req, res) => {
  try {

    const { uniqueID, name, email, password, role, className, cabin } = req.body;

    const existingUser = await User.findOne({ uniqueID });

    if (existingUser) {
      return res.status(400).json({ message: "User ID already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      uniqueID,
      name,
      email,
      password: hashedPassword,
      role,

      // ✅ Student only
      className: role === "Student" ? className : undefined,

      // ✅ Teacher only (THIS WAS MISSING)
      cabin: role === "Teacher" ? cabin : undefined
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully"
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

/* ==========================
   LOGIN
========================== */

router.post("/login", async (req, res) => {
  try {

    const { uniqueID, password } = req.body;

    const user = await User.findOne({ uniqueID });

    if (!user) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials"
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        name: user.name
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        uniqueID: user.uniqueID,
        name: user.name,
        role: user.role,
        className: user.className   // ✅ IMPORTANT
      }
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

module.exports = router;  