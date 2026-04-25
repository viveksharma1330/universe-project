const mongoose = require("mongoose");

const MarksSchema = new mongoose.Schema({

  studentID: {
    type: String,
    required: true
  },

  subject: {
    type: String,
    required: true
  },

  /* WRITTEN */

  totalWritten: Number,
  obtainedWritten: Number,

  /* PRACTICAL */

  totalPractical: Number,
  obtainedPractical: Number,

  /* INTERNAL */

  assignmentMarks: Number,
  attendanceMarks: Number,

  teacherID: {
    type: String
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Marks", MarksSchema);