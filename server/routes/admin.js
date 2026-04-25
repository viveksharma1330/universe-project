const express = require('express');
const router = express.Router();
// Import your Bouncers!
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

// The VIP Route: Notice how the bouncers stand before the final response
router.get('/dashboard', verifyToken, verifyRole('Admin'), (req, res) => {
    res.json({ message: "Welcome to the Admin Dashboard! You have VIP access." });
});

module.exports = router;