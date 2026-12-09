import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaInstagram } from "react-icons/fa";
import { PROFILE } from "../data/portfolio";

const Contact = () => {
  return (
    <footer
      id="contact"
      style={{
        padding: "5rem 0 3rem",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="container">
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.85rem",
            color: "var(--accent-secondary)",
            display: "block",
            marginBottom: "0.75rem",
          }}
        >
          (04) GET IN TOUCH
        </span>

        <h2
          style={{
            fontSize: "clamp(2rem, 5vw, 3.2rem)",
            fontWeight: 900,
            maxWidth: "700px",
            margin: "0 auto 1.25rem",
            lineHeight: 1.15,
          }}
        >
          Have a system to build or a network to secure?
        </h2>

        <p
          style={{
            color: "var(--text-secondary)",
            maxWidth: "540px",
            margin: "0 auto 2rem",
            lineHeight: 1.6,
          }}
        >
          Open to cybersecurity internships, full-stack Django/React projects,
          and collaborative research.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            justifyContent: "center",
            marginBottom: "4rem",
          }}
        >
          <a
            href={`mailto:${PROFILE.email}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.85rem 1.75rem",
              borderRadius: "999px",
              backgroundColor: "var(--accent)",
              color: "#fff",
              fontWeight: 600,
            }}
          >
            <FaEnvelope size={15} /> {PROFILE.email}
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.85rem 1.5rem",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <FaGithub size={16} /> GitHub
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.85rem 1.5rem",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <FaLinkedin size={16} /> LinkedIn
          </a>

          <a
            href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.85rem 1.5rem",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <FaPhone size={15} /> {PROFILE.phone}
          </a>

          <a
            href={PROFILE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.85rem 1.5rem",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <FaInstagram size={16} /> Instagram
          </a>
        </div>

        {/* Footer Watermark */}
        <div
          aria-hidden="true"
          style={{
            fontSize: "clamp(3.5rem, 13vw, 10rem)",
            fontWeight: 900,
            letterSpacing: "-0.04em",
            lineHeight: 0.9,
            color: "rgba(255,255,255,0.05)",
            userSelect: "none",
            marginBottom: "1.5rem",
          }}
        >
          {PROFILE.lastName}
        </div>

        <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
          © {new Date().getFullYear()} {PROFILE.firstName} {PROFILE.lastName}.
          Built with React &amp; TypeScript.
        </p>
      </div>
    </footer>
  );
};

export default Contact;
