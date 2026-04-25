const router = require("express").Router();
const auth = require("../middleware/auth");
const Invoice = require("../models/Invoice");

// GET /api/invoices
router.get("/", auth, async(req, res) => {
    const invoices = await Invoice.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(invoices);
});

// GET /api/invoices/mrr  — MRR aggregated by month
router.get("/mrr", auth, async(req, res) => {
    const data = await Invoice.aggregate([
        { $match: { status: "paid" } },
        {
            $group: {
                _id: { month: { $month: "$createdAt" }, year: { $year: "$createdAt" } },
                mrr: { $sum: "$amount" },
            },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);
    res.json(data);
});

module.exports = router;