import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { href: "#about", label: "about" },
  { href: "#skills", label: "skills" },
  { href: "#experience", label: "experience" },
  { href: "#projects", label: "projects" },
  { href: "#achievements", label: "achievements" },
  { href: "#contact", label: "contact" },
];

export default function Navbar({ darkMode, toggleDark }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 nav-glass"
        style={{
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 2rem",
          transition: "box-shadow 0.3s",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.3)" : "none",
        }}
      >
         {/* Logo */}
        <a
          href="#about"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
          }}
        >
          <Logo size={32} />
        </a>

        {/* Desktop Links */}
        <div
          className="hidden md:flex"
          style={{ gap: "2rem", alignItems: "center" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 12,
                color: active === link.href.slice(1) ? "var(--accent)" : "var(--muted)",
                textDecoration: "none",
                letterSpacing: "0.04em",
                transition: "color 0.2s",
                position: "relative",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--accent)")}
              onMouseLeave={(e) =>
                (e.target.style.color =
                  active === link.href.slice(1) ? "var(--accent)" : "var(--muted)")
              }
            >
              {link.label}
              {active === link.href.slice(1) && (
                <span
                  style={{
                    position: "absolute",
                    bottom: -4,
                    left: 0,
                    right: 0,
                    height: 1,
                    background: "var(--accent)",
                  }}
                />
              )}
            </a>
          ))}
          <button
            onClick={toggleDark}
            style={{
              background: "none",
              border: "1px solid var(--border)",
              color: "var(--muted)",
              cursor: "pointer",
              padding: "6px 8px",
              display: "flex",
              alignItems: "center",
              transition: "color 0.2s, border-color 0.2s",
            }}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--accent)";
              e.currentTarget.style.borderColor = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--muted)";
              e.currentTarget.style.borderColor = "var(--border)";
            }}
          >
            {darkMode ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden" style={{ gap: "0.75rem", alignItems: "center" }}>
          <button
            onClick={toggleDark}
            style={{
              background: "none",
              border: "none",
              color: "var(--muted)",
              cursor: "pointer",
              padding: 4,
            }}
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            style={{
              background: "none",
              border: "none",
              color: "var(--muted)",
              cursor: "pointer",
              padding: 4,
            }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="fixed md:hidden mobile-menu z-40"
          style={{ top: 60, left: 0, right: 0, padding: "1rem 2rem" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                fontFamily: "'Space Mono', monospace",
                fontSize: 13,
                color: active === link.href.slice(1) ? "var(--accent)" : "var(--muted)",
                textDecoration: "none",
                padding: "0.6rem 0",
                borderBottom: "1px solid var(--border)",
                letterSpacing: "0.06em",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

