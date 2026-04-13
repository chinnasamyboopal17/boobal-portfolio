import { useState } from "react";
import { skills } from "../data/portfolio";
import { useInView } from "../hooks/useInView";

const filters = ["All", "Cloud & IaC", "CI/CD & Containers", "Monitoring & SRE", "ITSM & Process", "Databases", "Development"];

function SkillCard({ skill, visible, index }) {
  const [hovered, setHovered] = useState(false);
  const accentColor =
    skill.color === "green" ? "var(--accent2)" : skill.color === "amber" ? "var(--accent3)" : "var(--accent)";

  return (
    <div
      className="card-border"
      style={{
        padding: "1.5rem",
        position: "relative",
        overflow: "hidden",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s`,
        cursor: "default",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Accent bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 3,
          height: "100%",
          background: accentColor,
          transition: "width 0.3s ease",
          width: hovered ? 5 : 3,
        }}
      />

      {/* Hover glow */}
      {hovered && (
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 120,
            height: 120,
            background: `radial-gradient(circle, ${accentColor}08 0%, transparent 70%)`,
            pointerEvents: "none",
          }}
        />
      )}

      <div
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 10,
          color: "var(--muted)",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: 4,
        }}
      >
        {skill.category}
      </div>
      <div
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 15,
          fontWeight: 700,
          color: "var(--text)",
          marginBottom: "1rem",
          letterSpacing: "-0.01em",
        }}
      >
        {skill.name}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
        {skill.tags.map((tag) => (
          <span key={tag} className={`tag-chip ${skill.color === "blue" ? "" : skill.color}`}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView();
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All" ? skills : skills.filter((s) => s.category === activeFilter);

  return (
    <section
      id="skills"
      ref={ref}
      style={{
        padding: "6rem 2rem",
        maxWidth: 1000,
        margin: "0 auto",
      }}
    >
      <div className="section-label">Core skills</div>
      <h2
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
          fontWeight: 700,
          marginBottom: "1.5rem",
          letterSpacing: "-0.02em",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.5s, transform 0.5s",
        }}
      >
        What I bring to the table
      </h2>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.5rem",
          marginBottom: "2rem",
          opacity: inView ? 1 : 0,
          transition: "opacity 0.5s 0.1s",
        }}
      >
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              letterSpacing: "0.05em",
              padding: "4px 12px",
              background:
                activeFilter === f ? "var(--accent)" : "transparent",
              color: activeFilter === f ? "#0a0e1a" : "var(--muted)",
              border: `1px solid ${activeFilter === f ? "var(--accent)" : "var(--border)"}`,
              cursor: "pointer",
              transition: "all 0.2s",
              borderRadius: 2,
            }}
            onMouseEnter={(e) => {
              if (activeFilter !== f) {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.color = "var(--accent)";
              }
            }}
            onMouseLeave={(e) => {
              if (activeFilter !== f) {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--muted)";
              }
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {filtered.map((skill, i) => (
          <SkillCard key={skill.name} skill={skill} visible={inView} index={i} />
        ))}
      </div>
    </section>
  );
}
