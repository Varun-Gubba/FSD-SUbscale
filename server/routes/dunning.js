const router     = require("express").Router();
const auth       = require("../middleware/auth");
const DunningLog = require("../models/DunningLog");
const Subscription = require("../models/Subscription");

// GET /api/dunning/status
router.get("/status", auth, async (req, res) => {
  const sub = await Subscription.findOne({ userId: req.user.id });
  const log = await DunningLog.findOne({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json({ subscriptionStatus: sub?.status, dunning: log });
});

module.exports = router;