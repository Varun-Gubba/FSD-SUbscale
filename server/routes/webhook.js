const router = require("express").Router();
const Subscription = require("../models/Subscription");
const DunningLog = require("../models/DunningLog");

// POST /api/webhook/payment
// Simulates Stripe sending a payment_failed event
router.post("/payment", async(req, res) => {
    const { userId, status } = req.body; // status: "failed" | "paid"

    if (status === "failed") {
        // Set grace period: 3 days from now
        const gracePeriodEnd = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

        await Subscription.findOneAndUpdate({ userId }, { status: "grace_period", gracePeriodEnd });

        // Log dunning attempt 1
        await DunningLog.create({
            userId,
            attempt: 1,
            status: "retrying",
            nextRetryAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // retry in 1 day
        });

        return res.json({ message: "Payment failed. Grace period started. Dunning triggered." });
    }

    if (status === "paid") {
        await Subscription.findOneAndUpdate({ userId }, { status: "active", gracePeriodEnd: null });
        await DunningLog.findOneAndUpdate({ userId }, { status: "recovered" });
        return res.json({ message: "Payment recovered. Subscription restored." });
    }

    res.status(400).json({ message: "Invalid status" });
});

module.exports = router;