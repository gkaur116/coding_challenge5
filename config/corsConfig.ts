import cors from "cors";

// Pull the allowed origins out of the environment variable and split on commas.
// Keeping this in .env means we can change who has access without touching code.
const allowedOrigins: string[] = process.env.ALLOWED_ORIGINS?.split(",") || [];

/**
 * CORS (Cross-Origin Resource Sharing) configuration.
 *
 * CORS controls which domains are allowed to make requests to this API
 * from a browser. Without this, browsers block cross-origin requests
 * by default (same-origin policy).
 */
export const corsConfig = cors({
    // Only allow requests from origins listed in our environment variable.
    // This prevents random websites from calling our API on behalf of users.
    origin: allowedOrigins,

    // Allow these HTTP methods for CRUD operations.
    methods: ["GET", "POST", "PUT", "DELETE"],

    // Allow these headers in requests.
    // Content-Type is needed so clients can send JSON bodies.
    // Authorization is included for future authentication support.
    allowedHeaders: ["Content-Type", "Authorization"],

    // maxAge — caches the preflight OPTIONS check for 10 minutes.
    // Browsers do a preflight before cross-origin requests, caching it
    // means they don't have to repeat it on every single call.
    maxAge: 600,
});
 