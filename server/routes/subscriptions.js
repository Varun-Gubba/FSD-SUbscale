const router = require("express").Router();
const auth = require("../middleware/auth");
const Subscription = require("../models/Subscription");
const Invoice = require("../models/Invoice");

const PRICES = { free: 0, pro: 999, enterprise: 4999 };

// GET /api/subscriptions/me
router.get("/me", auth, async(req, res) => {
    const sub = await Subscription.findOne({ userId: req.user.id });
    res.json(sub);
});

// POST /api/subscriptions/upgrade
router.post("/upgrade", auth, async(req, res) => {
    const { plan } = req.body;
    if (!["free", "pro", "enterprise"].includes(plan))
        return res.status(400).json({ message: "Invalid plan" });

    const sub = await Subscription.findOneAndUpdate({ userId: req.user.id }, { plan, status: "active", billingCycleStart: new Date() }, { new: true });

    if (plan !== "free") {
        await Invoice.create({
            userId: req.user.id,
            amount: PRICES[plan],
            status: "paid",
            plan,
            billingPeriodStart: new Date(),
            billingPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        });
    }

    res.json(sub);
});

module.exports = router;