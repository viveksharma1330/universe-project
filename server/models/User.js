const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({

  uniqueID: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  password: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["Admin", "Teacher", "Student"],
    default: "Student"
  },

  /* ✅ CLASS ONLY FOR STUDENT */

  className: {
    type: String,
    enum: [
      "TYCORE 1",
      "TYCORE 2",
      "TYCORE 3",
      "TYCORE 4",
      "TYCORE 5",
      "TYCORE 6"
    ]
    // ❌ NO DEFAULT
  },

  /* ✅ CABIN ONLY FOR TEACHER */

  cabin: {
    type: String
    // ❌ NO DEFAULT
  },

  /* Teacher Availability */

  availability: {
    type: String,
    enum: ["Available", "Busy"],
    default: "Busy"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("User", UserSchema);