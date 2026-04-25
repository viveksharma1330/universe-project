const jwt = require('jsonwebtoken');

/* =========================
   VERIFY TOKEN
========================= */
const verifyToken = (req, res, next) => {
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ message: "Access Denied. No token provided." });
    }

    try {
        const actualToken = token.startsWith('Bearer ')
            ? token.slice(7)
            : token;

        const verified = jwt.verify(actualToken, process.env.JWT_SECRET);

        req.user = verified; // ✅ attach user info

        next();

    } catch (err) {
        return res.status(401).json({ message: "Invalid Token." });
    }
};

/* =========================
   VERIFY ROLE (FIXED)
========================= */
const verifyRole = (...allowedRoles) => {
    return (req, res, next) => {

        if (!req.user || !req.user.role) {
            return res.status(401).json({ message: "User not authenticated" });
        }

        // ✅ FIX: normalize role
        const userRole = req.user.role.trim();

        if (!allowedRoles.includes(userRole)) {
            return res.status(403).json({
                message: "Access Denied. You do not have permission to do this."
            });
        }

        next();
    };
};

module.exports = { verifyToken, verifyRole };