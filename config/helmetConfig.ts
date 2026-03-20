import helmet from "helmet";

/**
 * Helmet security header setup for this API.
 *
 * Because we only send back JSON and never HTML, some of the
 * default browser-focused headers don't apply here and are
 * turned off or adjusted accordingly.
 */
export const helmetConfig = helmet({
    // contentSecurityPolicy — not needed here since we return JSON not HTML.
    // CSP is really meant for pages that render scripts and styles in a browser.
    // Leaving it on for a JSON API doesn't add protection and can cause problems.
    contentSecurityPolicy: false,

    // HSTS (HTTP Strict Transport Security) tells browsers to only use HTTPS.
    // In development we turn it off so we can test over plain HTTP.
    // In production this should be enabled to protect data in transit.
    hsts: process.env.NODE_ENV === "production"
        ? {
              maxAge: 31536000,        // 1 year in seconds
              includeSubDomains: true, // Apply to all subdomains too
              preload: true,           // Allow browser preload lists
          }
        : false,

    // frameguard — stops other sites from loading our responses in an iframe.
    // Setting it to deny means nothing can frame our API, preventing clickjacking.
    frameguard: { action: "deny" },

    // Remove the X-Powered-By header that Express adds by default.
    // This hides that we are using Express/Node so attackers have less
    // information about our tech stack to exploit.
    hidePoweredBy: true,

    // Prevent browsers from guessing (sniffing) the content type of responses.
    // Without this a browser might misinterpret a JSON response, causing issues.
    noSniff: true,
});
 