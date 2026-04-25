const mongoose = require("mongoose");

const StudyMaterialSchema = new mongoose.Schema({

  subject: {
    type: String,
    required: true
  },

  title: {
    type: String,
    required: true
  },

  file: {
    type: String,
    required: true
  },

  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  uploaderName: {
    type: String
  },

  uploaderRole: {
    type: String,
    enum: ["Teacher", "Student"]
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("StudyMaterial", StudyMaterialSchema);