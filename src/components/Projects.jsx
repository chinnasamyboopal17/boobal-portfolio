import { projects } from "../data/portfolio";
import { useInView } from "../hooks/useInView";
import { GitFork, ExternalLink, Zap } from "lucide-react";

function ProjectCard({ project, visible, index }) {
  const accentColor =
    project.color === "green"
      ? "var(--accent2)"
      : project.color === "amber"
      ? "var(--accent3)"
      : "var(--accent)";

  return (
    <div
      className="card-border"
      style={{
        padding: "1.75rem",
        position: "relative",
        overflow: "hidden",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`,
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
    >
      {/* Corner accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 60,
          height: 60,
          background: `linear-gradient(135deg, transparent 50%, ${accentColor}12 50%)`,
        }}
      />

      {/* Impact badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          background: `${accentColor}15`,
          color: accentColor,
          border: `1px solid ${accentColor}30`,
          padding: "3px 10px",
          borderRadius: 2,
          fontFamily: "'Space Mono', monospace",
          fontSize: 10,
          letterSpacing: "0.08em",
          width: "fit-content",
        }}
      >
        <Zap size={10} />
        {project.impact}
      </div>

      <h3
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "1.05rem",
          fontWeight: 700,
          color: "var(--text)",
          letterSpacing: "-0.01em",
          lineHeight: 1.3,
        }}
      >
        {project.title}
      </h3>

      <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.7, flex: 1 }}>
        {project.description}
      </p>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
        {project.tags.map((tag) => (
          <span
            key={tag}
            className={`tag-chip ${project.color === "blue" ? "" : project.color}`}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div style={{ display: "flex", gap: "0.75rem" }}>
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            color: "var(--muted)",
            textDecoration: "none",
            letterSpacing: "0.05em",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
        >
          <GitFork size={13} /> GitHub
        </a>
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            color: "var(--muted)",
            textDecoration: "none",
            letterSpacing: "0.05em",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
        >
          <ExternalLink size={13} /> Details
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView();

  return (
    <section
      id="projects"
      ref={ref}
      style={{ padding: "6rem 2rem", maxWidth: 1000, margin: "0 auto" }}
    >
      <div className="section-label">Work</div>
      <h2
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
          fontWeight: 700,
          marginBottom: "2.5rem",
          letterSpacing: "-0.02em",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.5s, transform 0.5s",
        }}
      >
        Projects & initiatives
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} visible={inView} index={i} />
        ))}
      </div>
    </section>
  );
}
