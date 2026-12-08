import { PROFILE } from "../data/portfolio";

const Navbar = () => {
  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: "1.25rem 0",
        backgroundColor: "rgba(7, 25, 20, 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <a
          href="#"
          style={{
            fontWeight: 800,
            fontSize: "1.15rem",
            letterSpacing: "-0.02em",
          }}
        >
          {PROFILE.firstName}{" "}
          <span style={{ color: "var(--accent)" }}>{PROFILE.lastName}</span>
        </a>

        <nav style={{ display: "flex", alignItems: "center", gap: "1.75rem" }}>
          <a
            href="#projects"
            style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}
          >
            Work (04)
          </a>
          <a
            href="#routine"
            style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}
          >
            Routine
          </a>
          <a
            href="#contact"
            style={{
              padding: "0.55rem 1.25rem",
              borderRadius: "999px",
              backgroundColor: "var(--accent)",
              color: "#fff",
              fontSize: "0.88rem",
              fontWeight: 600,
            }}
          >
            Let&apos;s talk
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
