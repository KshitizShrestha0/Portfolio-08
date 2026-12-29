
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, Eye, EyeOff } from "lucide-react";

import { useAuth } from "../context/AuthContext";

function AdminLogin() {
  const { login, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(email, password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F0E6]">
        <p className="text-sm text-[#52607A]">Checking authentication...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F0E6] px-5 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#DED6C8] bg-[#FFFDF8] p-8 shadow-sm sm:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#1E293B] text-white">
            <LockKeyhole size={25} />
          </div>

          <h1 className="text-2xl font-semibold text-[#1E293B]">
            Admin Login
          </h1>

          <p className="mt-2 text-sm text-[#52607A]">
            Sign in to manage your portfolio.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#1E293B]">
              Email Address
            </label>

            <div className="flex items-center rounded-lg border border-[#DED6C8] bg-white px-3 focus-within:border-[#A66A45]">
              <Mail size={18} className="text-[#52607A]" />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                autoComplete="username"
                required
                className="w-full bg-transparent px-3 py-3 text-sm text-[#1E293B] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#1E293B]">
              Password
            </label>

            <div className="flex items-center rounded-lg border border-[#DED6C8] bg-white px-3 focus-within:border-[#A66A45]">
              <LockKeyhole size={18} className="text-[#52607A]" />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                autoComplete="current-password"
                required
                className="w-full bg-transparent px-3 py-3 text-sm text-[#1E293B] outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[#52607A] hover:text-[#1E293B]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-[#1E293B] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#824C30] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-7 text-center text-xs text-[#52607A]">
          Restricted access · Authorized administrator only
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
