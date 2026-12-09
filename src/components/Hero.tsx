import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail, ShieldCheck } from "lucide-react";

const CURRENTLY_ITEMS = [
  "Year Two Cybersecurity at Institute of Accountancy Arusha",
  "Cybersecurity, network security & digital forensics · Practical Labs",
  "Building ShulePlusERP & TSMA Full-Stack Platforms",
  "Developing Apex Android App (Kotlin & Jetpack Compose)",
  "Live Routine & Daily Execution Synced via Google Sheets",
];

const Hero = () => {
  return (
    <section
      id="top"
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "clamp(4.5rem, 8vw, 7rem) 0 3.5rem",
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {/* Top Editorial Meta */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "2rem",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.78rem",
            color: "var(--text-secondary)",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              color: "var(--accent-secondary)",
            }}
          >
            <ShieldCheck size={15} />
            CYBERSECURITY · FULL-STACK · TANZANIA
          </span>
          <span>(01) EDITORIAL PROFILE · 2026</span>
        </div>

        {/* Watermark + Portrait Showcase */}
        <div
          style={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "2.5rem",
            alignItems: "center",
            marginBottom: "2.5rem",
          }}
        >
          {/* Oversized Background Watermark */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "50% auto auto 50%",
              transform: "translate(-50%, -50%)",
              fontSize: "clamp(4.5rem, 18vw, 13rem)",
              fontWeight: 900,
              letterSpacing: "-0.05em",
              lineHeight: 0.85,
              color: "rgba(255, 255, 255, 0.04)",
              userSelect: "none",
              pointerEvents: "none",
              whiteSpace: "nowrap",
              zIndex: 0,
            }}
          >
            BUKORI
          </div>

          {/* Left Headline & Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            style={{ position: "relative", zIndex: 2 }}
          >
            <h1
              style={{
                fontSize: "clamp(2.4rem, 5.5vw, 4.3rem)",
                fontWeight: 900,
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
                marginBottom: "1.15rem",
              }}
            >
              Daniel Bukori.
              <span
                style={{
                  display: "block",
                  color: "var(--accent-secondary)",
                }}
              >
                Secure Systems & Full-Stack Dev.
              </span>
            </h1>

            <p
              style={{
                fontSize: "1.05rem",
                lineHeight: 1.65,
                color: "var(--text-secondary)",
                maxWidth: "540px",
                marginBottom: "1.75rem",
              }}
            >
              I build resilient web, ERP, and mobile platforms while applying
              cybersecurity, network analysis, and digital forensics principles
              from the ground up.
            </p>

            {/* Editorial Action Buttons */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.75rem",
              }}
            >
              <a
                href="#projects"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  padding: "0.75rem 1.35rem",
                  borderRadius: "999px",
                  fontWeight: 700,
                  fontSize: "0.88rem",
                  backgroundColor: "var(--accent-secondary)",
                  color: "#06130e",
                  textDecoration: "none",
                }}
              >
                View Projects
                <ArrowDown size={16} />
              </a>

              <a
                href="#contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  padding: "0.75rem 1.35rem",
                  borderRadius: "999px",
                  fontWeight: 600,
                  fontSize: "0.88rem",
                  backgroundColor: "rgba(255,255,255,0.06)",
                  color: "var(--text-primary)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  textDecoration: "none",
                }}
              >
                <Mail size={15} />
                Get in touch
              </a>

              <a
                href="https://github.com/DanielBukori"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  padding: "0.75rem 1.15rem",
                  borderRadius: "999px",
                  fontWeight: 600,
                  fontSize: "0.88rem",
                  backgroundColor: "transparent",
                  color: "var(--text-secondary)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  textDecoration: "none",
                }}
              >
                GitHub
                <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>

          {/* Right Portrait Frame (/profile.jpg) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            style={{
              position: "relative",
              zIndex: 2,
              justifySelf: "center",
              width: "100%",
              maxWidth: "370px",
            }}
          >
            <div
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.14)",
                backgroundColor: "var(--bg-secondary)",
                aspectRatio: "3 / 4",
                boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
              }}
            >
              <img
                src="/profile.jpg"
                alt="Daniel Bukori"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  display: "block",
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* CURRENTLY Strip (Inspired by Editorial Portfolio) */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            padding: "1rem 0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "0.85rem",
          }}
        >
          {CURRENTLY_ITEMS.map((item, idx) => (
            <div
              key={idx}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.78rem",
                color: "var(--text-secondary)",
                display: "flex",
                alignItems: "flex-start",
                gap: "0.5rem",
              }}
            >
              <span style={{ color: "var(--accent-secondary)" }}>
                0{idx + 1}/
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
