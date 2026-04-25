const router = require("express").Router();
const auth = require("../middleware/auth");
const UsageEvent = require("../models/UsageEvent");

// POST /api/usage/log
router.post("/log", auth, async(req, res) => {
    const { eventType, quantity } = req.body;
    const event = await UsageEvent.create({ userId: req.user.id, eventType, quantity });
    res.status(201).json(event);
});

// GET /api/usage/summary
router.get("/summary", auth, async(req, res) => {
    const summary = await UsageEvent.aggregate([
        { $match: { userId: req.user.id } }, // Note: won't work directly — see below
        { $group: { _id: "$eventType", total: { $sum: "$quantity" } } },
    ]);
    res.json(summary);
});

module.exports = router;