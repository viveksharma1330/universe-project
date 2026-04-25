const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({

studentUniqueID:{
type:String,
required:true
},

subjectCode:{
type:String,
required:true
},

month:{
type:String,
required:true
},

totalClasses:{
type:Number,
required:true
},

attendedClasses:{
type:Number,
required:true
}

});

module.exports = mongoose.model("Attendance",AttendanceSchema);