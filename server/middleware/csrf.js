
import { doubleCsrf } from "csrf-csrf";

const isProduction = process.env.NODE_ENV === "production";

const {
  generateCsrfToken,
  doubleCsrfProtection,
} = doubleCsrf({
  getSecret: () => process.env.CSRF_SECRET,

  // Bind CSRF token to the current authentication cookie
  getSessionIdentifier: (req) => req.cookies?.token || "anonymous",

  cookieName: isProduction
    ? "__Host-portfolio.csrf"
    : "portfolio.csrf",

  cookieOptions: {
    httpOnly: true,
    sameSite: isProduction ? "none" : "lax",
    secure: isProduction,
    path: "/",
    maxAge: 24 * 60 * 60 * 1000,
  },

  size: 64,

  ignoredMethods: ["GET", "HEAD", "OPTIONS"],

  getCsrfTokenFromRequest: (req) => req.headers["x-csrf-token"],
});

export { generateCsrfToken, doubleCsrfProtection };
