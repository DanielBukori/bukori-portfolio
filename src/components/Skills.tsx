import { motion } from "framer-motion";
import { SKILL_PILLARS } from "../data/portfolio";

const Skills = () => {
  return (
    <section
      id="skills"
      style={{
        padding: "var(--section-spacing) 0",
        borderTop: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div className="container">
        <div style={{ marginBottom: "2.5rem" }}>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.85rem",
              color: "var(--accent-secondary)",
              display: "block",
              marginBottom: "0.5rem",
            }}
          >
            (02) TECHNICAL TOOLKIT
          </span>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 2.8rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            Security &amp; Engineering Stack
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {SKILL_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              style={{
                backgroundColor: "var(--bg-secondary)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "16px",
                padding: "1.75rem",
              }}
            >
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.85rem",
                  color: "var(--accent)",
                  fontWeight: 700,
                  display: "block",
                  marginBottom: "0.75rem",
                }}
              >
                {pillar.number}
              </span>

              <h3
                style={{
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  marginBottom: "0.4rem",
                }}
              >
                {pillar.title}
              </h3>

              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-secondary)",
                  marginBottom: "1.25rem",
                  lineHeight: 1.5,
                }}
              >
                {pillar.subtitle}
              </p>

              <div
                style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}
              >
                {pillar.items.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.76rem",
                      padding: "0.35rem 0.7rem",
                      borderRadius: "6px",
                      backgroundColor: "rgba(16, 185, 129, 0.1)",
                      color: "var(--text-primary)",
                      border: "1px solid rgba(16, 185, 129, 0.2)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
