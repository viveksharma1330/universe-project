const mongoose = require("mongoose");

const SubmissionSchema = new mongoose.Schema({

  assignmentID:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Assignment",
    required:true
  },

  studentID:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },

  file:{
    type:String
  },

  submittedAt:{
    type:Date,
    default:Date.now
  },

  marks:{
    type:Number,
    default:null
  },

  feedback:{
    type:String,
    default:""
  },

  /* 🔥 NEW FIELD (IMPORTANT) */

  status:{
    type:String,
    enum:["Pending","Checked"],
    default:"Pending"
  }

});

module.exports = mongoose.model("Submission",SubmissionSchema);