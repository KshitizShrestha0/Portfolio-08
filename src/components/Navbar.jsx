
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const navLinks = [
  { label: "Home", path: "/home" },
  { label: "About", path: "/about" },
  { label: "Skills", path: "/skills" },
  { label: "Projects", path: "/projects" },
  { label: "Education", path: "/education" },
  { label: "Experience", path: "/experience" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const navigateToSection = (path) => {
    closeMenu();

    if (location.pathname === path) {
      if (path === "/experience") {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
        return;
      }

      document.getElementById(path.slice(1))?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      navigate(path);
    }
  };

  const linkClass =
    "text-sm font-medium text-[#52607A] transition-colors duration-300 hover:text-[#824C30]";

  const talkButton =
    "inline-flex items-center justify-center gap-2 rounded-full bg-[#1E293B] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#824C30] hover:text-white";

  return (
    <header className="sticky top-0 z-50 border-b border-[#DED6C8] bg-[#F5F0E6]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">

        {/* Logo + Brand Name */}
        <Link
          to="/home"
          onClick={closeMenu}
          aria-label="Kshitiz Shrestha - Go to Home"
          className="group inline-flex items-center gap-3 outline-none"
        >
          <img
            src="/logo.png"
            alt=""
            width="64"
            height="64"
            className="h-16 w-16 shrink-0 rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
          />

          <span className="whitespace-nowrap text-[17px] font-bold leading-none tracking-tight text-[#1E293B] transition-colors duration-300 group-hover:text-[#824C30]">
            Kshitiz<span className="text-[#824C30]">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.path}
              type="button"
              onClick={() => navigateToSection(link.path)}
              className={`${linkClass} ${
                location.pathname === link.path
                  ? "text-[#824C30]"
                  : ""
              }`}
            >
              {link.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => navigateToSection("/contact")}
            className={talkButton}
          >
            Let's Talk <span aria-hidden="true">↗</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DED6C8] text-xl text-[#1E293B] md:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-[#DED6C8] bg-[#FFFDF8] px-5 py-5 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.path}
                type="button"
                onClick={() => navigateToSection(link.path)}
                className={`rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors hover:bg-[#F5F0E6] hover:text-[#824C30] ${
                  location.pathname === link.path
                    ? "text-[#824C30]"
                    : "text-[#52607A]"
                }`}
              >
                {link.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => navigateToSection("/contact")}
              className={`${talkButton} mt-2 w-full`}
            >
              Let's Talk ↗
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
