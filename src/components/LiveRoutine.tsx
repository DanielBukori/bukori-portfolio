import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, RefreshCw } from "lucide-react";

interface DailyWorkItem {
  id: string;
  date: string;
  task: string;
  project: string;
  status: string;
  completed: boolean;
}

interface ProjectProgress {
  id: string;
  name: string;
  progress: number;
  status: string;
  updatedAt: string;
}

interface RoutinePayload {
  day: string;
  weeklySummary: {
    label: string;
    completedTasks: number;
    totalTasks: number;
    completionPercent: number;
  };
  dailyTasks: DailyWorkItem[];
  projects: ProjectProgress[];
}

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbynW9ys0dQfbTDdhIHVMQkUCo3XwFgZkcrdSohGaIiGsAz7Pb8FontwufmTFaSNT93kJQ/exec";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isRoutinePayload = (value: unknown): value is RoutinePayload => {
  if (!isRecord(value) || !isRecord(value.weeklySummary)) return false;
  const summary = value.weeklySummary;
  return (
    typeof value.day === "string" &&
    typeof summary.label === "string" &&
    typeof summary.completedTasks === "number" &&
    typeof summary.totalTasks === "number" &&
    typeof summary.completionPercent === "number" &&
    Array.isArray(value.dailyTasks) &&
    value.dailyTasks.every(
      (item) =>
        isRecord(item) &&
        typeof item.id === "string" &&
        typeof item.date === "string" &&
        typeof item.task === "string" &&
        typeof item.project === "string" &&
        typeof item.status === "string" &&
        typeof item.completed === "boolean",
    ) &&
    Array.isArray(value.projects) &&
    value.projects.every(
      (item) =>
        isRecord(item) &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.progress === "number" &&
        typeof item.status === "string" &&
        typeof item.updatedAt === "string",
    )
  );
};

const cardStyle = {
  backgroundColor: "var(--bg-secondary)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "14px",
  padding: "1.5rem",
};

const LiveRoutine = () => {
  const [data, setData] = useState<RoutinePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshToken, setRefreshToken] = useState(0);

  useEffect(() => {
    let active = true;
    const loadRoutine = async () => {
      try {
        const response = await fetch(`${APPS_SCRIPT_URL}?t=${Date.now()}`);
        if (!response.ok) {
          throw new Error(`Sheet API ilijibu kwa status ${response.status}.`);
        }

        const json: unknown = await response.json();
        if (isRecord(json) && typeof json.message === "string") {
          throw new Error(json.message);
        }
        if (!isRoutinePayload(json)) {
          throw new Error(
            "Apps Script bado inatumia muundo wa zamani. Sasisha Code.gs na redeploy web app.",
          );
        }

        if (active) {
          setData(json);
          setError("");
        }
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Imeshindikana kusoma takwimu za kazi kutoka kwenye sheet.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadRoutine();
    const interval = setInterval(() => void loadRoutine(), 120000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [refreshToken]);

  const percent = Math.min(
    100,
    Math.max(0, data?.weeklySummary.completionPercent ?? 0),
  );

  return (
    <section
      id="routine"
      style={{
        padding: "var(--section-spacing) 0",
        borderTop: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1rem",
            marginBottom: "2rem",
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
              (03) WORK PROGRESS &amp; PROJECTS
            </span>
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 2.8rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              Maendeleo ya Kazi &amp; Miradi
            </h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setRefreshToken((token) => token + 1);
              }}
              title="Sync work progress from Google Sheet"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.35rem",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.75rem",
                padding: "0.4rem 0.75rem",
                borderRadius: "999px",
                backgroundColor: "rgba(255,255,255,0.05)",
                color: "var(--text-primary)",
                border: "1px solid rgba(255,255,255,0.12)",
                cursor: "pointer",
              }}
            >
              <RefreshCw size={13} />
              Sync Sheet
            </button>

            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.78rem",
                padding: "0.4rem 0.9rem",
                borderRadius: "999px",
                backgroundColor: error
                  ? "rgba(255, 77, 141, 0.12)"
                  : "rgba(16, 185, 129, 0.12)",
                color: error ? "var(--accent)" : "var(--accent-secondary)",
                border: `1px solid ${error ? "rgba(255, 77, 141, 0.25)" : "rgba(16, 185, 129, 0.25)"}`,
              }}
            >
              {loading
                ? "● SYNCING..."
                : error
                  ? "● NEEDS SETUP"
                  : `● LIVE: ${data?.day}`}
            </span>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            style={{
              ...cardStyle,
              borderColor: "rgba(255, 77, 141, 0.35)",
              color: "var(--text-secondary)",
              marginBottom: "1.25rem",
            }}
          >
            {error}
          </div>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.25rem",
            marginBottom: "1.25rem",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={cardStyle}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: "0.5rem",
              }}
            >
              <span
                style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}
              >
                {data?.weeklySummary.label || "Mafanikio ya Wiki"}
              </span>
              <span
                style={{
                  fontSize: "1.75rem",
                  fontWeight: 900,
                  color: "var(--accent-secondary)",
                }}
              >
                {loading && !data ? "..." : `${percent}%`}
              </span>
            </div>

            <div
              style={{
                height: "8px",
                width: "100%",
                borderRadius: "999px",
                backgroundColor: "rgba(255,255,255,0.08)",
                overflow: "hidden",
                marginBottom: "0.65rem",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${percent}%`,
                  backgroundColor: "var(--accent-secondary)",
                  transition: "width 0.35s ease",
                }}
              />
            </div>

            <div
              style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}
            >
              Kazi zilizokamilika:{" "}
              <strong>{data?.weeklySummary.completedTasks ?? 0}</strong> /{" "}
              {data?.weeklySummary.totalTasks ?? 0}
            </div>
          </motion.div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            style={cardStyle}
          >
            <h3
              style={{
                fontSize: "1.05rem",
                fontWeight: 700,
                marginBottom: "1rem",
              }}
            >
              Kazi za Leo
            </h3>
            {!loading && data?.dailyTasks.length === 0 && (
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                Hakuna kazi zilizowekwa kwa leo.
              </p>
            )}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.65rem",
              }}
            >
              {data?.dailyTasks.map((task) => (
                <div
                  key={task.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.8rem 0.9rem",
                    borderRadius: "10px",
                    backgroundColor: task.completed
                      ? "rgba(16, 185, 129, 0.06)"
                      : "rgba(255,255,255,0.03)",
                    border: task.completed
                      ? "1px solid rgba(16, 185, 129, 0.24)"
                      : "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.65rem",
                    }}
                  >
                    {task.completed ? (
                      <CheckCircle2 size={17} color="var(--accent-secondary)" />
                    ) : (
                      <Clock size={17} color="var(--text-secondary)" />
                    )}
                    <div>
                      <div style={{ fontSize: "0.9rem", fontWeight: 500 }}>
                        {task.task}
                      </div>
                      {task.project && (
                        <div
                          style={{
                            color: "var(--text-secondary)",
                            fontSize: "0.75rem",
                            marginTop: "0.2rem",
                          }}
                        >
                          {task.project}
                        </div>
                      )}
                    </div>
                  </div>
                  <span
                    style={{
                      color: task.completed
                        ? "var(--accent-secondary)"
                        : "var(--text-secondary)",
                      fontSize: "0.75rem",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {task.completed ? "Completed" : task.status}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 }}
            style={cardStyle}
          >
            <h3
              style={{
                fontSize: "1.05rem",
                fontWeight: 700,
                marginBottom: "1rem",
              }}
            >
              Progress ya Miradi
            </h3>
            {!loading && data?.projects.length === 0 && (
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                Hakuna miradi iliyowekwa bado.
              </p>
            )}
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              {data?.projects.map((project) => {
                const projectPercent = Math.min(
                  100,
                  Math.max(0, project.progress),
                );
                return (
                  <div key={project.id}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "0.75rem",
                        marginBottom: "0.4rem",
                      }}
                    >
                      <span style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                        {project.name}
                      </span>
                      <span
                        style={{
                          color: "var(--accent)",
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.8rem",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {projectPercent}%
                      </span>
                    </div>
                    <div
                      style={{
                        height: "7px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(255,255,255,0.08)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${projectPercent}%`,
                          height: "100%",
                          borderRadius: "999px",
                          backgroundColor: "var(--accent)",
                          transition: "width 0.35s ease",
                        }}
                      />
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        color: "var(--text-secondary)",
                        fontSize: "0.75rem",
                        marginTop: "0.35rem",
                      }}
                    >
                      <span>{project.status}</span>
                      {project.updatedAt && (
                        <span>Updated {project.updatedAt}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LiveRoutine;
