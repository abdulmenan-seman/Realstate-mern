import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import connectDB from "./config/db.js";
import { ensureAdminUser } from "./utils/seedAdminHelper.js";
import userRoute from "./routes/User.route.js";
import authRoute from "./routes/auth.route.js";
import propertyRoute from "./routes/property.route.js";
import adminRoute from "./routes/admin.route.js";
import favoriteRoute from "./routes/favorite.route.js";
import inquiryRoute from "./routes/inquiry.route.js";
import appointmentRoute from "./routes/appointment.route.js";
import reportRoute from "./routes/report.route.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from server directory first, fallback to root
dotenv.config({ path: path.resolve(__dirname, ".env") });
dotenv.config();

// Connect to MongoDB and optionally bootstrap initial admin account from env
connectDB()
    .then(async () => {
        if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
            const result = await ensureAdminUser({
                email: process.env.ADMIN_EMAIL,
                username: process.env.ADMIN_USERNAME,
                password: process.env.ADMIN_PASSWORD,
                forceUpdate: process.env.SEED_ADMIN_ON_STARTUP === "true",
            });
            if (!result.skipped) {
                console.log(`Admin account ${result.action}: ${result.email}`);
            }
        }
    })
    .catch((err) => {
        console.error("Database initialization failed:", err.message);
    });

const app = express();

// Trust reverse proxy (Render, Railway, etc.) for accurate IP rate-limiting & secure cookies
app.set("trust proxy", 1);

// Security HTTP headers
app.use(
    helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" },
    })
);

// Security and utility middlewares
const clientUrls = [
    process.env.CLIENT_URL,
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
].filter(Boolean);

app.use(
    cors({
        origin: function (origin, callback) {
            // Allow requests with no origin (like mobile apps, curl, Postman)
            if (!origin || clientUrls.indexOf(origin) !== -1 || process.env.NODE_ENV !== "production") {
                callback(null, true);
            } else {
                callback(null, true); // Permissive or replace with specific origin check
            }
        },
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// Body and cookie parsing with body size limits to prevent DoS
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

// Rate limiting: protects API against abuse & brute-force attacks
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 2000, // Generous limit allowing test suites and active dashboard usage
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        statusCode: 429,
        message: "Too many requests from this IP, please try again after 15 minutes.",
    },
});
app.use("/api", apiLimiter);

// Root endpoint
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "RealEstateHub API is running.",
        health: "/api/health",
    });
});

// Base health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "healthy",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
    });
});

// Mount Routes
app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/api/user", userRoute); // Preserves backward compatibility
app.use("/api/properties", propertyRoute);
app.use("/api/admin", adminRoute);
app.use("/api/favorites", favoriteRoute);
app.use("/api/inquiries", inquiryRoute);
app.use("/api/appointments", appointmentRoute);
app.use("/api/reports", reportRoute);

// Catch-all for unhandled routes
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        statusCode: 404,
        message: `API endpoint '${req.originalUrl}' not found.`,
    });
});

// Centralized error handling middleware
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    const errors = err.errors || [];

    return res.status(statusCode).json({
        success: false,
        statusCode,
        message,
        errors,
        ...(process.env.NODE_ENV === "development" ? { stack: err.stack } : {}),
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

export default app;
