import { useState } from "react";
import { experience } from "../data/portfolio";
import { useInView } from "../hooks/useInView";
import { ChevronDown, ChevronUp, Building2, MapPin, Calendar } from "lucide-react";

function ExpCard({ job, visible, index }) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <div
      style={{
        display: "flex",
        gap: "1.5rem",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.5s ease ${index * 0.15}s, transform 0.5s ease ${index * 0.15}s`,
      }}
    >
      {/* Timeline */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div className="timeline-dot" />
        {index < experience.length - 1 && (
          <div
            style={{
              width: 1,
              flex: 1,
              background: "var(--border)",
              minHeight: 40,
              marginTop: 4,
            }}
          />
        )}
      </div>

      {/* Content */}
      <div
        className="card-border"
        style={{
          flex: 1,
          padding: "1.5rem",
          marginBottom: "1.5rem",
          cursor: "pointer",
        }}
        onClick={() => setExpanded((e) => !e)}
      >
        {/* Meta */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "0.75rem",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              color: "var(--accent)",
              letterSpacing: "0.08em",
            }}
          >
            <Calendar size={11} />
            {job.date}
          </div>
          {job.current && (
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                background: "rgba(104,211,145,0.15)",
                color: "var(--accent2)",
                border: "1px solid rgba(104,211,145,0.3)",
                padding: "1px 8px",
                borderRadius: 2,
                letterSpacing: "0.08em",
              }}
            >
              CURRENT
            </span>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div style={{ flex: 1 }}>
            <h3
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "clamp(1rem, 2vw, 1.15rem)",
                fontWeight: 700,
                color: "var(--text)",
                letterSpacing: "-0.01em",
                marginBottom: 4,
              }}
            >
              {job.role}
            </h3>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.75rem",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  fontSize: 13,
                  color: "var(--muted)",
                }}
              >
                <Building2 size={12} />
                {job.company}
                {job.companyType && (
                  <span style={{ fontSize: 11, color: "var(--muted)" }}>· {job.companyType}</span>
                )}
              </span>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  fontSize: 12,
                  color: "var(--muted)",
                }}
              >
                <MapPin size={11} />
                {job.location}
              </span>
            </div>

            {job.subtitle && (
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  color: "var(--accent)",
                  marginTop: 4,
                  opacity: 0.8,
                }}
              >
                {job.subtitle}
              </div>
            )}
          </div>

          <button
            style={{
              background: "none",
              border: "none",
              color: "var(--muted)",
              cursor: "pointer",
              padding: 4,
              transition: "color 0.2s",
              flexShrink: 0,
            }}
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {/* Bullets - expandable */}
        <div
          style={{
            overflow: "hidden",
            maxHeight: expanded ? 1000 : 0,
            transition: "max-height 0.4s ease",
          }}
        >
          <ul
            style={{
              marginTop: "1.25rem",
              paddingLeft: 0,
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "0.6rem",
            }}
          >
            {job.bullets.map((b, bi) => (
              <li
                key={bi}
                style={{
                  fontSize: 14,
                  color: "var(--muted)",
                  lineHeight: 1.7,
                  display: "flex",
                  gap: "0.75rem",
                  alignItems: "flex-start",
                }}
              >
                <span style={{ color: "var(--accent)", marginTop: 6, flexShrink: 0 }}>▸</span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const [ref, inView] = useInView();

  return (
    <section
      id="experience"
      ref={ref}
      style={{ padding: "6rem 2rem", maxWidth: 1000, margin: "0 auto" }}
    >
      <div className="section-label">Career</div>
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
        Work experience
      </h2>

      <div>
        {experience.map((job, i) => (
          <ExpCard key={job.id} job={job} visible={inView} index={i} />
        ))}
      </div>
    </section>
  );
}
