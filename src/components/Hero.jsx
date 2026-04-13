import { useTypingEffect } from "../hooks/useTypingEffect";
import { personalInfo, stats } from "../data/portfolio";
import { MapPin, Mail, Phone, Link2, GitFork, Download } from "lucide-react";

function AnimatedStat({ value, label, delay }) {
  return (
    <div
      style={{
        animation: `fadeUp 0.7s ease ${delay}s both`,
      }}
    >
      <div
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
          fontWeight: 700,
          color: "var(--accent)",
          lineHeight: 1,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 11,
          color: "var(--muted)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginTop: 4,
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function Hero() {
  const role = useTypingEffect(personalInfo.roles);

  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "80px 2rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid background */}
      <div
        className="hero-grid-bg"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      />

      {/* Glow effect */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(99,179,237,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(104,211,145,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 960,
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
          width: "100%",
        }}
      >
        {/* Tag */}
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 12,
            color: "var(--accent)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "center",
            gap: 12,
            animation: "fadeUp 0.7s ease 0s both",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: 32,
              height: 1,
              background: "var(--accent)",
            }}
          />
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "var(--accent2)",
                display: "inline-block",
                animation: "pulse 2s ease-in-out infinite",
              }}
            />
            {personalInfo.tagline}
          </span>
        </div>

        {/* Name */}
        <h1
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            marginBottom: "0.5rem",
            animation: "fadeUp 0.7s ease 0.1s both",
          }}
        >
          Chinnasamy
          <br />
          <span style={{ color: "var(--accent)" }}>Boobal</span>
          <span className="cursor-blink" />
        </h1>

        {/* Dynamic Role */}
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "clamp(0.9rem, 2.2vw, 1.2rem)",
            color: "var(--muted)",
            marginBottom: "0.5rem",
            letterSpacing: "0.02em",
            animation: "fadeUp 0.7s ease 0.2s both",
            minHeight: "1.6em",
          }}
        >
          {role}
          <span className="cursor-blink" style={{ marginLeft: 2 }} />
        </div>

        {/* Location */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            color: "var(--muted)",
            fontSize: 13,
            marginBottom: "2rem",
            animation: "fadeUp 0.7s ease 0.25s both",
          }}
        >
          <MapPin size={13} />
          {personalInfo.location}
        </div>

        {/* Description */}
        <p
          style={{
            fontSize: "1.05rem",
            color: "var(--muted)",
            maxWidth: 560,
            lineHeight: 1.8,
            marginBottom: "2.5rem",
            animation: "fadeUp 0.7s ease 0.3s both",
          }}
        >
          {personalInfo.summary}
        </p>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: "3rem",
            marginBottom: "2.5rem",
            flexWrap: "wrap",
          }}
        >
          {stats.map((s, i) => (
            <AnimatedStat key={s.label} value={s.value} label={s.label} delay={0.4 + i * 0.08} />
          ))}
        </div>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            animation: "fadeUp 0.7s ease 0.7s both",
          }}
        >
          <a href={`mailto:${personalInfo.email}`} className="btn-primary">
            Get in touch
          </a>
          <a href="#experience" className="btn-outline">
            View experience
          </a>
          <a
            href={personalInfo.resumeUrl}
            download
            className="btn-outline"
            style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
          >
            <Download size={13} />
            Resume
          </a>
        </div>

        {/* Social Links */}
        <div
          style={{
            display: "flex",
            gap: "1.25rem",
            marginTop: "2rem",
            animation: "fadeUp 0.7s ease 0.8s both",
          }}
        >
          {[
            { href: personalInfo.linkedin, icon: <Link2 size={16} />, label: "LinkedIn" },
            { href: `mailto:${personalInfo.email}`, icon: <Mail size={16} />, label: "Email" },
            { href: `tel:${personalInfo.phone}`, icon: <Phone size={16} />, label: "Phone" },
            { href: personalInfo.github, icon: <GitFork size={16} />, label: "GitHub" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              title={s.label}
              style={{
                color: "var(--muted)",
                transition: "color 0.2s, transform 0.2s",
                display: "flex",
                alignItems: "center",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--accent)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--muted)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
