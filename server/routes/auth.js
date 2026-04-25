const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Subscription = require("../models/Subscription");

// POST /api/auth/register
router.post("/register", async(req, res) => {
    const { name, email, password, companyName } = req.body;
    try {
        // Validate required fields
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email, and password are required" });
        }

        if (await User.findOne({ email }))
            return res.status(400).json({ message: "Email already registered" });

        const passwordHash = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, passwordHash, companyName });
        await Subscription.create({ userId: user._id });

        const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
        res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
    } catch (err) {
        console.error("Register error:", err);
        res.status(500).json({ message: err.message });
    }
});

// POST /api/auth/login
router.post("/login", async(req, res) => {
    const { email, password } = req.body;
    try {
        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        if (!user.passwordHash) {
            return res.status(500).json({ message: "User account is corrupted - missing password" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
        res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ message: err.message });
    }
});

// GET /api/auth/me
router.get("/me", require("../middleware/auth"), async(req, res) => {
    const user = await User.findById(req.user.id).select("-passwordHash");
    res.json(user);
});

module.exports = router;