import { useEffect, useRef, useState } from "react";
import { achievements } from "../data/portfolio";
import { useInView } from "../hooks/useInView";

function AchCard({ ach, visible, index }) {
  const accentColor =
    ach.color === "green"
      ? "var(--accent2)"
      : ach.color === "amber"
      ? "var(--accent3)"
      : "var(--accent)";

  return (
    <div
      className="card-border"
      style={{
        padding: "2rem 1.5rem",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(24px) scale(0.97)",
        transition: `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`,
      }}
    >
      {/* Glow accent top */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "60%",
          height: 2,
          background: accentColor,
          opacity: 0.7,
        }}
      />

      <div style={{ fontSize: 32, marginBottom: "0.75rem" }}>{ach.icon}</div>

      <div
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
          fontWeight: 700,
          color: accentColor,
          lineHeight: 1,
          marginBottom: "0.75rem",
          letterSpacing: "-0.02em",
        }}
      >
        {ach.value}
      </div>

      <div
        style={{
          fontSize: 13,
          color: "var(--muted)",
          lineHeight: 1.6,
          maxWidth: 200,
          margin: "0 auto",
        }}
      >
        {ach.description}
      </div>
    </div>
  );
}

export default function Achievements() {
  const [ref, inView] = useInView();

  return (
    <section
      id="achievements"
      ref={ref}
      style={{ padding: "6rem 2rem", maxWidth: 1000, margin: "0 auto" }}
    >
      <div className="section-label">Impact</div>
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
        Key achievements
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {achievements.map((a, i) => (
          <AchCard key={i} ach={a} visible={inView} index={i} />
        ))}
      </div>
    </section>
  );
}
