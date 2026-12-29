
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  adminLogin,
  adminLogout,
  getCurrentAdmin,
} from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check existing admin session
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const data = await getCurrentAdmin();
        setAdmin(data.admin);
      } catch {
        setAdmin(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Admin Login
  const login = async (email, password) => {
    const data = await adminLogin(email, password);
    setAdmin(data.admin);
    return data;
  };

  // Admin Logout
  const logout = async () => {
    await adminLogout();
    setAdmin(null);
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        loading,
        isAuthenticated: Boolean(admin),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom Hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
