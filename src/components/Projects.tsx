import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { PROJECTS, type ProjectCategory } from "../data/portfolio";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Cybersecurity",
  "Mobile",
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      style={{
        padding: "var(--section-spacing) 0",
      }}
    >
      <div className="container">
        {/* Kichwa cha Section (Editorial Numbering Style) */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1.5rem",
            marginBottom: "2.5rem",
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.85rem",
                color: "var(--accent-secondary)",
                display: "block",
                marginBottom: "0.5rem",
              }}
            >
              (0{PROJECTS.length}) SELECTED WORK
            </span>
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 2.8rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              Featured Projects
            </h2>
          </div>

          {/* Filter Tabs */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  style={{
                    padding: "0.55rem 1.15rem",
                    borderRadius: "999px",
                    border: isActive
                      ? "1px solid var(--accent)"
                      : "1px solid rgba(255,255,255,0.15)",
                    backgroundColor: isActive
                      ? "var(--accent)"
                      : "rgba(255,255,255,0.03)",
                    color: isActive ? "#fff" : "var(--text-secondary)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid ya Kadi za Miradi */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              style={{
                backgroundColor: "var(--bg-secondary)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "16px",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "1.5rem",
              }}
            >
              <div>
                {project.imageUrl && (
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} screenshot`}
                    style={{
                      width: "100%",
                      aspectRatio: "16 / 9",
                      objectFit: "cover",
                      objectPosition: "top",
                      borderRadius: "10px",
                      marginBottom: "1.25rem",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  />
                )}
                {/* Namba & Kategoria */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "1.25rem",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.8rem",
                  }}
                >
                  <span style={{ color: "var(--text-secondary)" }}>
                    {project.number}
                  </span>
                  <span
                    style={{
                      padding: "0.25rem 0.75rem",
                      borderRadius: "999px",
                      backgroundColor: "rgba(16, 185, 129, 0.12)",
                      color: "var(--accent-secondary)",
                    }}
                  >
                    {project.category}
                  </span>
                </div>

                {/* Big Metric Callout */}
                <div style={{ marginBottom: "1.25rem" }}>
                  <div
                    style={{
                      fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                      fontWeight: 900,
                      color: "var(--text-primary)",
                      lineHeight: 1.1,
                    }}
                  >
                    {project.metric}
                  </div>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--accent-secondary)",
                      fontFamily: "'JetBrains Mono', monospace",
                      marginTop: "0.25rem",
                    }}
                  >
                    {project.metricLabel}
                  </div>
                </div>

                {/* Jina la Mradi & Maelezo */}
                <h3
                  style={{
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    marginBottom: "0.6rem",
                  }}
                >
                  {project.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                  }}
                >
                  {project.summary}
                </p>
              </div>

              {/* Tech Stack & GitHub Links */}
              <div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.75rem",
                        padding: "0.3rem 0.7rem",
                        borderRadius: "6px",
                        backgroundColor: "rgba(255,255,255,0.05)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    paddingTop: "1rem",
                    display: "flex",
                    gap: "1.25rem",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                  }}
                >
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        color: "var(--text-primary)",
                      }}
                    >
                      <FaGithub size={15} /> Source Code ↗
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        color: "var(--accent)",
                      }}
                    >
                      <FaExternalLinkAlt size={13} /> Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
