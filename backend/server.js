

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();
const authRoutes = require("./routes/authRoutes");
const authLimiter = require("./middleware/rateLimiter");

app.use(cors());
app.use(express.json());
app.use("/api/auth", authLimiter, authRoutes);
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "AIRvault server is running"
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`AIRvault server running on port ${PORT}`);
    });
};

startServer();
