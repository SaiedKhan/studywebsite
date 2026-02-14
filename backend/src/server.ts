/**
 * Express server entry point.
 * Assembles middleware, routes, and error handling.
 */
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import { config, logger, prisma } from "./config";
import { errorHandler } from "./middleware";

// Module routes
import { tutorRoutes } from "./modules/tutors";
import { leadRoutes } from "./modules/leads";
import { authRoutes } from "./modules/auth";
import { subjectRoutes } from "./modules/subjects";

const app = express();

// ─── Global Middleware ────────────────────────────────────────────────────────

// Security headers
app.use(helmet());

// CORS — allow frontend origin
app.use(
  cors({
    origin: config.cors.origin,
    credentials: true,
  })
);

// Request parsing
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// HTTP request logging
app.use(
  morgan("short", {
    stream: { write: (msg: string) => logger.info(msg.trim()) },
  })
);

// Rate limiting — 100 requests per minute per IP
app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: "Too many requests, slow down" },
  })
);

// ─── Health Check ─────────────────────────────────────────────────────────────

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ─── API Routes ───────────────────────────────────────────────────────────────

app.use("/api/auth", authRoutes);
app.use("/api/tutors", tutorRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/leads", leadRoutes);

// ─── 404 Catch-All ────────────────────────────────────────────────────────────

app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Endpoint not found" });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────

app.use(errorHandler);

// ─── Start Server ─────────────────────────────────────────────────────────────

async function bootstrap() {
  try {
    // Verify database connection
    await prisma.$connect();
    logger.info("Database connected successfully");

    app.listen(config.port, () => {
      logger.info(
        `Server running on http://localhost:${config.port} [${config.nodeEnv}]`
      );
    });
  } catch (error) {
    logger.error("Failed to start server", { error });
    process.exit(1);
  }
}

bootstrap();

export default app;
