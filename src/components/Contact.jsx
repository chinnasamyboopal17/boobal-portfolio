import { useState } from "react";
import { personalInfo } from "../data/portfolio";
import { useInView } from "../hooks/useInView";
import { Mail, Phone, Link2, GitFork, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    // Simulate send (integrate EmailJS here)
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    }, 1200);
  };

  const contacts = [
    { icon: <Mail size={15} />, label: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: <Phone size={15} />, label: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: <Link2 size={15} />, label: "LinkedIn Profile", href: personalInfo.linkedin },
    { icon: <GitFork size={15} />, label: "GitHub", href: personalInfo.github },
  ];

  const inputStyle = {
    width: "100%",
    background: "var(--surface)",
    border: "1px solid var(--border)",
    color: "var(--text)",
    padding: "10px 14px",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 14,
    outline: "none",
    transition: "border-color 0.2s",
    borderRadius: 0,
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{ padding: "6rem 2rem", maxWidth: 1000, margin: "0 auto" }}
    >
      <div className="section-label">Let's connect</div>
      <h2
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
          fontWeight: 700,
          marginBottom: "0.75rem",
          letterSpacing: "-0.02em",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.5s, transform 0.5s",
        }}
      >
        Open to opportunities
      </h2>
      <p
        style={{
          color: "var(--muted)",
          fontSize: 14,
          marginBottom: "3rem",
          maxWidth: 480,
          opacity: inView ? 1 : 0,
          transition: "opacity 0.5s 0.1s",
        }}
      >
        I'm actively exploring SRE and DevOps roles in Bengaluru. Let's talk about uptime,
        infrastructure, and making things not break.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2rem",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.5s 0.2s, transform 0.5s 0.2s",
        }}
        className="contact-grid"
      >
        {/* Contact Info */}
        <div>
          <div
            className="card-border"
            style={{ padding: "2rem", marginBottom: "1.25rem" }}
          >
            <h3
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "1rem",
                fontWeight: 700,
                marginBottom: "1.5rem",
                color: "var(--text)",
              }}
            >
              Ready to build reliable systems?
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 12,
                    color: "var(--muted)",
                    textDecoration: "none",
                    padding: "8px 12px",
                    border: "1px solid var(--border)",
                    transition: "color 0.2s, border-color 0.2s, background 0.2s",
                    letterSpacing: "0.03em",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--accent)";
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.background = "rgba(99,179,237,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--muted)";
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <span style={{ color: "var(--accent)" }}>{c.icon}</span>
                  {c.label}
                </a>
              ))}
            </div>
          </div>

          {/* Status card */}
          <div
            className="card-border"
            style={{ padding: "1.25rem", position: "relative", overflow: "hidden" }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 2,
                background: "var(--accent2)",
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                color: "var(--accent2)",
                letterSpacing: "0.08em",
                marginBottom: 6,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "var(--accent2)",
                  animation: "pulse 2s infinite",
                }}
              />
              AVAILABLE FOR HIRE
            </div>
            <p style={{ fontSize: 12.5, color: "var(--muted)", lineHeight: 1.6 }}>
              Open to SRE, DevOps, and Cloud Infrastructure roles. Preferably Bengaluru, open to
              remote.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            required
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
          />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={form.email}
            onChange={handleChange}
            required
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
          />
          <textarea
            name="message"
            placeholder="Your message..."
            value={form.message}
            onChange={handleChange}
            required
            rows={6}
            style={{ ...inputStyle, resize: "vertical", minHeight: 120 }}
            onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
          />
          <button
            type="submit"
            disabled={sending || sent}
            className="btn-primary"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              opacity: sending ? 0.7 : 1,
            }}
          >
            {sent ? (
              <>
                <CheckCircle size={15} /> Message sent!
              </>
            ) : sending ? (
              "Sending..."
            ) : (
              <>
                <Send size={14} /> Send message
              </>
            )}
          </button>
        </form>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
