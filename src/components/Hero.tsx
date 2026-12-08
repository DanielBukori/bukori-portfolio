import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaArrowDown,
  FaArrowRight,
} from "react-icons/fa";
import { PROFILE, CURRENTLY } from "../data/portfolio";
import profileImg from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        paddingTop: "110px",
        paddingBottom: "4rem",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <div className="container" style={{ position: "relative" }}>
        {/* Watermark Kubwa Nyuma ya Picha (BUKORI) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          aria-hidden="true"
          style={{
            fontSize: "clamp(4.5rem, 16vw, 13rem)",
            fontWeight: 900,
            letterSpacing: "-0.04em",
            lineHeight: 0.9,
            color: "rgba(255, 255, 255, 0.07)",
            textAlign: "center",
            userSelect: "none",
            pointerEvents: "none",
          }}
        >
          {PROFILE.lastName}
        </motion.div>

        {/* Picha Yako Juu ya Watermark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "clamp(-2.5rem, -5vw, -4.5rem)",
            marginBottom: "2rem",
            position: "relative",
            zIndex: 2,
          }}
        >
          <img
            src={profileImg}
            alt={`${PROFILE.firstName} ${PROFILE.lastName}`}
            style={{
              width: "210px",
              height: "250px",
              objectFit: "cover",
              borderRadius: "16px",
              border: "2px solid rgba(255,255,255,0.15)",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.6)",
            }}
          />
        </motion.div>

        {/* Jina, Role & Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto" }}
        >
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.85rem",
              color: "var(--accent-secondary)",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              marginBottom: "0.75rem",
            }}
          >
            {PROFILE.role}
          </p>

          <h1
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: "1.75rem",
              color: "var(--text-primary)",
            }}
          >
            {PROFILE.tagline}
          </h1>

          {/* Action Buttons (Pill Style) */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.9rem",
              justifyContent: "center",
              marginBottom: "3.5rem",
            }}
          >
            <a
              href="#projects"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.8rem 1.6rem",
                borderRadius: "999px",
                backgroundColor: "var(--accent)",
                color: "#fff",
                fontWeight: 600,
                fontSize: "0.95rem",
              }}
            >
              View Projects <FaArrowDown size={13} />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.8rem 1.5rem",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.2)",
                backgroundColor: "rgba(255,255,255,0.03)",
                fontWeight: 500,
                fontSize: "0.95rem",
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
                padding: "0.8rem 1.5rem",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.2)",
                backgroundColor: "rgba(255,255,255,0.03)",
                fontWeight: 500,
                fontSize: "0.95rem",
              }}
            >
              <FaLinkedin size={16} /> LinkedIn
            </a>

            <a
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.8rem 1.5rem",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.2)",
                backgroundColor: "rgba(255,255,255,0.03)",
                fontWeight: 500,
                fontSize: "0.95rem",
              }}
            >
              Get in touch <FaArrowRight size={13} />
            </a>
          </div>
        </motion.div>

        {/* "CURRENTLY" Strip (Inayoendana na Ratiba Yako) */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.12)",
            borderBottom: "1px solid rgba(255,255,255,0.12)",
            padding: "1.5rem 0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {CURRENTLY.map((item, idx) => (
            <div key={idx}>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.75rem",
                  color: "var(--accent-secondary)",
                  textTransform: "uppercase",
                  display: "block",
                  marginBottom: "0.3rem",
                }}
              >
                0{idx + 1} / {item.label}
              </span>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.45,
                }}
              >
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
