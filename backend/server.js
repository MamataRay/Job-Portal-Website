require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");


const authRoutes =  require("./routes/authRoutes");
const userRoutes =  require("./routes/userRoutes");
const jobRoutes =  require("./routes/jobRoutes");
const  applicationRoutes=  require("./routes/applicationRoutes");
const savedJobsRoutes = require("./routes/savedJobsRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes")


const app = express();

//Middleware to handle CORS
app.use(
    cors({
        origin: process.env.CLIENT_URL || "*",
        methods: ["GET" , "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

//Ensure DB connection per request (serverless-safe)
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (err) {
        next(err);
    }
});

//Middleware
app.use(express.json());

//Normalize repeated slashes (e.g. //api/user/profile) so routes still match
app.use((req, res, next) => {
    if (req.url.includes("//")) {
        const [pathPart, query = ""] = req.url.split("?");
        req.url = pathPart.replace(/\/{2,}/g, "/") + (query ? `?${query}` : "");
    }
    next();
});

// Routes
app.use("/api/auth",authRoutes);
app.use("/api/user",userRoutes);
app.use("/api/jobs",jobRoutes);
app.use("/api/applications",applicationRoutes);
app.use("/api/save-jobs",savedJobsRoutes);
app.use("/api/analytics",analyticsRoutes);


// Vercel instances are ephemeral; uploads there are returned as data URLs.
if (!process.env.VERCEL) {
    app.use("/uploads", express.static(path.join(__dirname, "uploads")));
}
app.get("/", (req, res) => {
    res.status(200).json({ status: "ok" });
});

const PORT = process.env.PORT || 5000;
if (require.main === module) {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
