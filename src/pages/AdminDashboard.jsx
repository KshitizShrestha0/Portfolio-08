
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  RefreshCw,
  LogOut,
  ExternalLink,
  FolderGit2,
} from "lucide-react";

import { apiRequest } from "../lib/api";
import { useAuth } from "../context/AuthContext";

function AdminDashboard() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchProjects = useCallback(async () => {
    try {
      setError("");
      const data = await apiRequest("/projects");
      setProjects(data.projects || []);
    } catch (err) {
      setError(err.message || "Failed to load projects.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleVisibility = async (project) => {
    try {
      setUpdatingId(project._id);
      setError("");
      setMessage("");

      const data = await apiRequest(
        `/projects/${project._id}/visibility`,
        {
          method: "PATCH",
          body: JSON.stringify({
            isVisible: !project.isVisible,
          }),
        }
      );

      setProjects((current) =>
        current.map((item) =>
          item._id === project._id ? data.project : item
        )
      );

      setMessage(data.message);
    } catch (err) {
      setError(err.message || "Failed to update visibility.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSync = async () => {
    try {
      setSyncing(true);
      setError("");
      setMessage("");

      const data = await apiRequest("/github/sync", {
        method: "POST",
      });

      setMessage(
        `${data.syncedCount} GitHub repositories synchronized successfully.`
      );

      await fetchProjects();
    } catch (err) {
      setError(err.message || "GitHub synchronization failed.");
    } finally {
      setSyncing(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/admin/login", { replace: true });
    } catch (err) {
      setError(err.message || "Logout failed.");
    }
  };

  const visibleCount = projects.filter(
    (project) => project.isVisible
  ).length;

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1E293B]">
      <header className="border-b border-[#DED6C8] bg-[#FFFDF8]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5">
          <div>
            <h1 className="text-xl font-semibold">Portfolio Admin</h1>
            <p className="mt-1 text-sm text-[#52607A]">
              Manage your GitHub projects
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-[#DED6C8] px-4 py-2 text-sm font-medium transition hover:bg-[#F5F0E6]"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-8">
          <p className="text-sm text-[#52607A]">Welcome back,</p>
          <h2 className="mt-1 text-2xl font-semibold">
            {admin?.email || "Administrator"}
          </h2>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#DED6C8] bg-[#FFFDF8] p-5">
            <p className="text-sm text-[#52607A]">Total Projects</p>
            <p className="mt-2 text-3xl font-semibold">
              {projects.length}
            </p>
          </div>

          <div className="rounded-xl border border-[#DED6C8] bg-[#FFFDF8] p-5">
            <p className="text-sm text-[#52607A]">Public Projects</p>
            <p className="mt-2 text-3xl font-semibold">
              {visibleCount}
            </p>
          </div>

          <div className="rounded-xl border border-[#DED6C8] bg-[#FFFDF8] p-5">
            <p className="text-sm text-[#52607A]">Hidden Projects</p>
            <p className="mt-2 text-3xl font-semibold">
              {projects.length - visibleCount}
            </p>
          </div>
        </div>

        <section className="rounded-xl border border-[#DED6C8] bg-[#FFFDF8]">
          <div className="flex flex-col justify-between gap-4 border-b border-[#DED6C8] p-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold">GitHub Projects</h3>
              <p className="mt-1 text-sm text-[#52607A]">
                Choose which repositories appear on your portfolio.
              </p>
            </div>

            <button
              onClick={handleSync}
              disabled={syncing}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#1E293B] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#824C30] disabled:opacity-60"
            >
              <RefreshCw
                size={16}
                className={syncing ? "animate-spin" : ""}
              />
              {syncing ? "Syncing..." : "Sync GitHub"}
            </button>
          </div>

          <div className="p-5">
            {message && (
              <p className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                {message}
              </p>
            )}

            {error && (
              <p className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            {loading ? (
              <p className="py-10 text-center text-sm text-[#52607A]">
                Loading projects...
              </p>
            ) : projects.length === 0 ? (
              <div className="py-12 text-center">
                <FolderGit2
                  size={35}
                  className="mx-auto mb-3 text-[#A66A45]"
                />
                <p className="font-medium">No projects found</p>
                <p className="mt-1 text-sm text-[#52607A]">
                  Sync your GitHub repositories to get started.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {projects.map((project) => (
                  <div
                    key={project._id}
                    className="flex flex-col justify-between gap-4 rounded-lg border border-[#DED6C8] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-semibold">
                          {project.name}
                        </h4>

                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            project.isVisible
                              ? "bg-green-100 text-green-700"
                              : "bg-[#F0EAE0] text-[#52607A]"
                          }`}
                        >
                          {project.isVisible ? "Public" : "Hidden"}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-[#52607A]">
                        {project.description || "No description"}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#52607A]">
                        {project.language && (
                          <span>{project.language}</span>
                        )}

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[#A66A45]"
                        >
                          View GitHub <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>

                    <button
                      onClick={() => handleVisibility(project)}
                      disabled={updatingId === project._id}
                      className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#DED6C8] px-4 py-2 text-sm font-medium transition hover:bg-[#F5F0E6] disabled:opacity-50"
                    >
                      {project.isVisible ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}

                      {updatingId === project._id
                        ? "Updating..."
                        : project.isVisible
                          ? "Hide Project"
                          : "Show Project"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
