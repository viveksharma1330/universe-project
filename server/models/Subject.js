const mongoose = require('mongoose');

const SubjectSchema = new mongoose.Schema({
    subjectName: { type: String, required: true },
    subjectCode: { type: String, required: true, unique: true },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Links to a Teacher
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // List of Students
    department: { type: String, required: true }
});

// THIS is the magic line that fixes your error!
module.exports = mongoose.model('Subject', SubjectSchema);