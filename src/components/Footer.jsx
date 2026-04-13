import { personalInfo } from "../data/portfolio";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "2rem",
        textAlign: "center",
        fontFamily: "'Space Mono', monospace",
        fontSize: 11,
        color: "var(--muted)",
        letterSpacing: "0.1em",
      }}
    >
      <div style={{ marginBottom: 6 }}>
        <span style={{ color: "var(--accent)" }}>boobal.dev</span> — built with React + Tailwind + Framer Motion
      </div>
      <div>© {new Date().getFullYear()} Chinnasamy Boobal. All rights reserved.</div>
    </footer>
  );
}
