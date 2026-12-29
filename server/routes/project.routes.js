
import express from "express";
import mongoose from "mongoose";

import Project from "../models/Project.js";
import authenticateAdmin from "../middleware/authenticate.js";

const router = express.Router();

// Get all projects - Admin Only
router.get("/", authenticateAdmin, async (req, res) => {
  try {
    const projects = await Project.find().sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
    });
  }
});

// Get only visible projects - Public
router.get("/public", async (req, res) => {
  try {
    const projects = await Project.find({ isVisible: true }).sort({
      updatedAt: -1,
    });

    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch public projects",
    });
  }
});

// Update project visibility - Admin Only
router.patch("/:id/visibility", authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { isVisible } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID.",
      });
    }

    if (typeof isVisible !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isVisible must be true or false.",
      });
    }

    const project = await Project.findByIdAndUpdate(
      id,
      { $set: { isVisible } },
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: `Project ${isVisible ? "shown" : "hidden"} successfully.`,
      project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update project visibility.",
    });
  }
});

export default router;
