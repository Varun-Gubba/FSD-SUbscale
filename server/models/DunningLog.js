const mongoose = require("mongoose");

const DunningLogSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    attempt: { type: Number, default: 1 },
    status: { type: String, enum: ["pending", "retrying", "recovered", "suspended"], default: "pending" },
    nextRetryAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model("DunningLog", DunningLogSchema);