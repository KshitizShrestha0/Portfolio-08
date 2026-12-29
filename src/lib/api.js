
const API_URL = import.meta.env.VITE_API_URL;

let csrfToken = null;

// Get CSRF Token
export const getCsrfToken = async () => {
  const response = await fetch(`${API_URL}/auth/csrf-token`, {
    method: "GET",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to get CSRF token.");
  }

  csrfToken = data.csrfToken;

  return csrfToken;
};

// Reusable API Request
export const apiRequest = async (endpoint, options = {}) => {
  const method = (options.method || "GET").toUpperCase();

  const headers = {
    ...options.headers,
  };

  const isUnsafeMethod = !["GET", "HEAD", "OPTIONS"].includes(method);

  if (isUnsafeMethod) {
    if (!csrfToken) {
      await getCsrfToken();
    }

    headers["x-csrf-token"] = csrfToken;
  }

  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    method,
    headers,
    credentials: "include",
  });

  const data = await response.json();

  if (data.csrfToken) {
    csrfToken = data.csrfToken;
  }

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
};

// Admin Login
export const adminLogin = async (email, password) => {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
};

// Admin Logout
export const adminLogout = async () => {
  return apiRequest("/auth/logout", {
    method: "POST",
  });
};

// Get Logged-in Admin
export const getCurrentAdmin = async () => {
  return apiRequest("/auth/me");
};
