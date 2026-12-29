
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { rateLimit } from "express-rate-limit";

import Admin from "../models/Admin.js";
import authenticateAdmin from "../middleware/authenticate.js";
import { generateCsrfToken } from "../middleware/csrf.js";

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    success: false,
    message: "Too many login attempts. Try again later.",
  },
});

// Generate CSRF Token
router.get("/csrf-token", (req, res) => {
  const csrfToken = generateCsrfToken(req, res);

  res.status(200).json({
    success: true,
    csrfToken,
  });
});

// Admin Login
router.post("/login", loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const admin = await Admin.findOne({
      email: email.toLowerCase().trim(),
    }).select("+password");

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    // Bind the new CSRF token to the authenticated JWT
    req.cookies.token = token;

    const csrfToken = generateCsrfToken(req, res, {
      overwrite: true,
    });

    res.status(200).json({
      success: true,
      message: "Admin login successful.",
      csrfToken,
      admin: {
        id: admin._id,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed.",
    });
  }
});

// Get Logged-in Admin
router.get("/me", authenticateAdmin, (req, res) => {
  res.status(200).json({
    success: true,
    admin: {
      id: req.admin._id,
      email: req.admin.email,
      role: req.admin.role,
    },
  });
});

// Admin Logout
router.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  // Generate a fresh anonymous CSRF token
  delete req.cookies.token;

  const csrfToken = generateCsrfToken(req, res, {
    overwrite: true,
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully.",
    csrfToken,
  });
});

export default router;
