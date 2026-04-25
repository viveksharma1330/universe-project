const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema({
  message: {
    type: String,
    required: true
  },

  targetType: {
    type: String,
    enum: ["all", "class"],
    required: true
  },

  targetValue: {
    type: String,
    required: true
  },

  senderID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Notification", NotificationSchema);