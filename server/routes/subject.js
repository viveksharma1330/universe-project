const express = require('express');
const router = express.Router();
const Subject = require('../models/Subject');
const User = require('../models/User'); // Perfect, you added this!
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

// Route 1: Create a new Subject (ADMIN ONLY)
router.post('/create', verifyToken, verifyRole('Admin'), async (req, res) => {
    try {
        const { subjectName, subjectCode, department } = req.body;

        // Check if the subject code already exists
        const existingSubject = await Subject.findOne({ subjectCode });
        if (existingSubject) {
            return res.status(400).json({ message: "Subject code already exists!" });
        }

        // Create and save the new subject
        const newSubject = new Subject({ subjectName, subjectCode, department });
        await newSubject.save();

        res.status(201).json({ message: "Subject created successfully!", subject: newSubject });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- THIS IS THE NEW ASSIGN TEACHER ROUTE ---
// Route 2: Assign a Teacher to a Subject (ADMIN ONLY)
router.put('/assign-teacher', verifyToken, verifyRole('Admin'), async (req, res) => {
    try {
        const { subjectCode, teacherID } = req.body;

        // 1. Find the Subject
        const subject = await Subject.findOne({ subjectCode });
        if (!subject) return res.status(404).json({ message: "Subject not found!" });

        // 2. Find the Teacher
        const teacher = await User.findOne({ uniqueID: teacherID, role: 'Teacher' });
        if (!teacher) return res.status(404).json({ message: "Teacher not found!" });

        // 3. Link them together using the Teacher's secret database _id
        subject.teacher = teacher._id;
        await subject.save();

        res.json({ message: `Teacher ${teacher.name} assigned to ${subject.subjectName}!` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// --------------------------------------------

module.exports = router;