const express = require("express");
const router = express.Router();

const {
    signup,
    login
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Signup
router.post("/signup", signup);

// Login
router.post("/login", login);

// Protected profile route
router.get("/profile", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "Welcome! You are authenticated.",
        user: req.user
    });
});

// Admin-only route
router.get(
    "/admin",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Admin! You have full access."
        });
    }
);

module.exports = router;