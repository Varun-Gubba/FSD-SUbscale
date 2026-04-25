require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/subscriptions", require("./routes/subscriptions"));
app.use("/api/invoices", require("./routes/invoices"));
app.use("/api/usage", require("./routes/usage"));
app.use("/api/dunning", require("./routes/dunning"));
app.use("/api/webhook", require("./routes/webhook"));

// ✅ Health check route (very useful)
app.get("/", (req, res) => {
    res.send("API is running 🚀");
});

// ✅ MongoDB Connection + Server Start
const PORT = process.env.PORT || 4000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected ✅");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT} 🚀`);
        });
    })
    .catch((err) => {
        console.error("MongoDB connection error ❌:", err.message);
        process.exit(1);
    });