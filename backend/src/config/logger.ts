/**
 * Structured logger using Winston.
 * Outputs JSON in production, colorized text in development.
 */
import winston from "winston";
import { config } from "./env";

const { combine, timestamp, printf, colorize, json } = winston.format;

const devFormat = combine(
  colorize(),
  timestamp({ format: "HH:mm:ss" }),
  printf(({ timestamp, level, message, ...meta }) => {
    const metaStr = Object.keys(meta).length ? JSON.stringify(meta) : "";
    return `${timestamp} [${level}] ${message} ${metaStr}`;
  })
);

const prodFormat = combine(timestamp(), json());

export const logger = winston.createLogger({
  level: config.isDev ? "debug" : "info",
  format: config.isDev ? devFormat : prodFormat,
  transports: [
    new winston.transports.Console(),
    // In production, add file or external transport here
  ],
  // Don't exit on uncaught exceptions
  exitOnError: false,
});
