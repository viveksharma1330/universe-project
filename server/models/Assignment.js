const mongoose = require("mongoose");

const AssignmentSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  deadline: {
    type: Date,
    required: true
  },

  subjectCode: {
    type: String,
    required: true
  },

  teacherID: {
    type: String,
    required: true
  },

  /* ✅ CLASS (NEW FIELD) */

  className: {
    type: String,
    enum: [
      "TYCORE 1",
      "TYCORE 2",
      "TYCORE 3",
      "TYCORE 4",
      "TYCORE 5",
      "TYCORE 6"
    ],
    required: true
  },

  /* PDF question file */

  pdf: {
    type: String
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Assignment", AssignmentSchema);