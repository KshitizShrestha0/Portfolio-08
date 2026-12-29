import { useEffect } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import { useAuth } from "./context/AuthContext";

function ScrollToSection() {
  const location = useLocation();

  useEffect(() => {
    const sectionId = location.pathname.replace("/", "") || "home";

    const scrollToTarget = () => {
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    };

    const frameId = requestAnimationFrame(scrollToTarget);

    return () => cancelAnimationFrame(frameId);
  }, [location.pathname]);

  return null;
}

// Public Portfolio Layout
function PublicLayout() {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
      <Navbar />

      <ScrollToSection />

      <main
        id="main-content"
        className="w-full flex-1"
      >
        <Home />
      </main>

      <Footer />
    </div>
  );
}

// Protected Admin Route
function ProtectedAdminRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] px-4">
        <p className="text-center text-sm text-[var(--text-muted)]">
          Checking authentication...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <AdminDashboard />;
}

function App() {
  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <Routes>
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin"
          element={<ProtectedAdminRoute />}
        />

        <Route
          path="*"
          element={<PublicLayout />}
        />
      </Routes>
    </div>
  );
}

export default App;