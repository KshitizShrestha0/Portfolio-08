
import express from "express";
import Project from "../models/Project.js";
import authenticateAdmin from "../middleware/authenticate.js";

const router = express.Router();

// Reusable GitHub repository fetch function
const fetchGitHubRepositories = async () => {
  const username = process.env.GITHUB_USERNAME;
  const token = process.env.GITHUB_TOKEN;

  if (!username || !token) {
    throw new Error("GitHub configuration is missing.");
  }

  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
      },
    }
  );

  if (!response.ok) {
    const error = new Error("Unable to fetch GitHub repositories.");
    error.status = response.status;
    throw error;
  }

  const repositories = await response.json();

  if (!Array.isArray(repositories)) {
    throw new Error("Invalid GitHub API response.");
  }

  return repositories.filter((repo) => !repo.fork);
};

// Fetch GitHub repositories - Admin Only
router.get("/repos", authenticateAdmin, async (req, res) => {
  try {
    const repositories = await fetchGitHubRepositories();

    const projects = repositories.map((repo) => ({
      githubId: repo.id,
      name: repo.name,
      description: repo.description || "",
      githubUrl: repo.html_url,
      language: repo.language || "",
      topics: repo.topics || [],
      githubUpdatedAt: repo.updated_at,
    }));

    return res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    console.error("GitHub fetch error:", error.message);

    return res.status(error.status || 500).json({
      success: false,
      message: "Unable to fetch GitHub repositories.",
    });
  }
});

// Sync GitHub repositories to MongoDB - Admin Only
router.post("/sync", authenticateAdmin, async (req, res) => {
  try {
    const repositories = await fetchGitHubRepositories();

    const operations = repositories.map((repo) => ({
      updateOne: {
        filter: { githubId: repo.id },
        update: {
          $set: {
            name: repo.name,
            description: repo.description || "",
            githubUrl: repo.html_url,
            language: repo.language || "",
            topics: repo.topics || [],
            githubUpdatedAt: repo.updated_at,
          },
          $setOnInsert: {
            isVisible: false,
          },
        },
        upsert: true,
      },
    }));

    if (operations.length > 0) {
      await Project.bulkWrite(operations);
    }

    return res.status(200).json({
      success: true,
      message: "GitHub repositories synced successfully.",
      syncedCount: repositories.length,
    });
  } catch (error) {
    console.error("GitHub sync error:", error.message);

    return res.status(error.status || 500).json({
      success: false,
      message: "Project synchronization failed.",
    });
  }
});

export default router;
