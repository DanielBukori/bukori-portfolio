import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, RefreshCw } from "lucide-react";

interface ScheduleItem {
  id: string;
  time: string;
  duration: string;
  activity: string;
  status?: string;
  completed?: boolean;
}

interface MonthlySummary {
  label: string;
  completedSessions: number;
  targetSessions: number;
  consistencyRate: string;
}

interface RoutinePayload {
  day: string;
  completionPercent: number;
  completedCount: number;
  totalCount: number;
  monthlySummary: MonthlySummary;
  schedule: ScheduleItem[];
}

type FilterMode = "all" | "pending" | "completed";

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwcW34UgEL_2wUEZ5hwnMiCD81tzWSIDbrCPjkJHMRWG7O9KaBKGlGlf43M2gbKidXqjQ/exec";

const EMPTY_DATA: RoutinePayload = {
  day: "Loading...",
  completionPercent: 0,
  completedCount: 0,
  totalCount: 0,
  monthlySummary: {
    label: "Mwezi Huu (Actual Logged)",
    completedSessions: 0,
    targetSessions: 0,
    consistencyRate: "0%",
  },
  schedule: [],
};

const DONE_VALUES = new Set([
  "done",
  "completed",
  "complete",
  "ndio",
  "yes",
  "✓",
  "✔",
  "true",
]);

const isCompletedStatus = (status?: string, completedFlag?: boolean) => {
  if (typeof completedFlag === "boolean") return completedFlag;
  if (!status) return false;
  return DONE_VALUES.has(status.trim().toLowerCase());
};

const LiveRoutine = () => {
  const [data, setData] = useState<RoutinePayload>(EMPTY_DATA);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLive, setIsLive] = useState<boolean>(false);
  const [filter, setFilter] = useState<FilterMode>("all");

  const loadRoutine = () => {
    if (!APPS_SCRIPT_URL) {
      setLoading(false);
      return;
    }

    setLoading(true);
    fetch(`${APPS_SCRIPT_URL}?t=${Date.now()}`)
      .then((res) => res.json())
      .then((json) => {
        if (json && Array.isArray(json.schedule)) {
          const normalizedSchedule: ScheduleItem[] = json.schedule.map(
            (item: Partial<ScheduleItem>, index: number) => {
              const done = isCompletedStatus(item.status, item.completed);
              return {
                id: item.id || `slot-${index}`,
                time: item.time || "Block",
                duration: item.duration || "",
                activity: item.activity || "Untitled Session",
                status: item.status || (done ? "Completed" : "Pending"),
                completed: done,
              };
            },
          );

          const total = normalizedSchedule.length;
          const completed = normalizedSchedule.filter(
            (s) => s.completed,
          ).length;
          const computedPercent =
            typeof json.completionPercent === "number"
              ? json.completionPercent
              : total > 0
                ? Math.round((completed / total) * 100)
                : 0;

          setData({
            day: json.day || "Live Routine",
            completionPercent: computedPercent,
            completedCount:
              typeof json.completedCount === "number"
                ? json.completedCount
                : completed,
            totalCount:
              typeof json.totalCount === "number" ? json.totalCount : total,
            monthlySummary: json.monthlySummary || {
              label: "Mwezi Huu (Actual Logged)",
              completedSessions: completed,
              targetSessions: total,
              consistencyRate: `${computedPercent}%`,
            },
            schedule: normalizedSchedule,
          });
          setIsLive(true);
        }
      })
      .catch(() => {
        setIsLive(false);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadRoutine();
    const interval = setInterval(loadRoutine, 120000);
    return () => clearInterval(interval);
  }, []);

  const percent = Math.min(100, Math.max(0, data.completionPercent));
  const filteredSchedule = data.schedule.filter((slot) => {
    if (filter === "completed") return Boolean(slot.completed);
    if (filter === "pending") return !slot.completed;
    return true;
  });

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
              (03) WEEKLY EXECUTION &amp; SHEET SYNC
            </span>
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 2.8rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              Routine Progress &amp; Milestones
            </h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <button
              type="button"
              onClick={loadRoutine}
              title="Sync from Google Sheet"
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
                backgroundColor: "rgba(16, 185, 129, 0.12)",
                color: "var(--accent-secondary)",
                border: "1px solid rgba(16, 185, 129, 0.25)",
              }}
            >
              {loading
                ? "● SYNCING SHEET..."
                : isLive
                  ? `● LIVE SYNC: ${data.day}`
                  : "● OFFLINE / CHECK DEPLOY"}
            </span>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.25rem",
            marginBottom: "2rem",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              backgroundColor: "var(--bg-secondary)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "14px",
              padding: "1.5rem",
            }}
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
                Mafanikio ya Wiki (Actual)
              </span>
              <span
                style={{
                  fontSize: "1.75rem",
                  fontWeight: 900,
                  color: "var(--accent-secondary)",
                }}
              >
                {loading && data.totalCount === 0 ? "..." : `${percent}%`}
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
              Imekamilika: <strong>{data.completedCount}</strong> kati ya{" "}
              <strong>{data.totalCount}</strong> vipengele
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            style={{
              backgroundColor: "var(--bg-secondary)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "14px",
              padding: "1.5rem",
            }}
          >
            <span
              style={{
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                display: "block",
                marginBottom: "0.4rem",
              }}
            >
              {data.monthlySummary.label}
            </span>
            <div
              style={{
                fontSize: "1.75rem",
                fontWeight: 900,
                color: "var(--accent)",
                marginBottom: "0.35rem",
              }}
            >
              {loading && data.totalCount === 0
                ? "..."
                : data.monthlySummary.consistencyRate}
            </div>
            <div
              style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}
            >
              Vipindi vilivyokamilishwa:{" "}
              <strong>{data.monthlySummary.completedSessions}</strong> /{" "}
              {data.monthlySummary.targetSessions}
            </div>
          </motion.div>
        </div>

        <div
          style={{
            backgroundColor: "var(--bg-secondary)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "16px",
            padding: "1.75rem",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1.15rem",
            }}
          >
            <h3 style={{ fontSize: "1.05rem", fontWeight: 700, margin: 0 }}>
              Ratiba &amp; Hali ya Kila Kipengele (Synced from Sheet)
            </h3>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {(["all", "pending", "completed"] as FilterMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFilter(mode)}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.72rem",
                    textTransform: "capitalize",
                    padding: "0.3rem 0.7rem",
                    borderRadius: "8px",
                    cursor: "pointer",
                    backgroundColor:
                      filter === mode
                        ? "rgba(16, 185, 129, 0.18)"
                        : "rgba(255,255,255,0.04)",
                    color:
                      filter === mode
                        ? "var(--accent-secondary)"
                        : "var(--text-secondary)",
                    border:
                      filter === mode
                        ? "1px solid rgba(16, 185, 129, 0.35)"
                        : "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}
          >
            {filteredSchedule.map((slot) => {
              const done = Boolean(slot.completed);
              return (
                <div
                  key={slot.id}
                  style={{
                    width: "100%",
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.85rem 1.1rem",
                    borderRadius: "10px",
                    backgroundColor: done
                      ? "rgba(16, 185, 129, 0.06)"
                      : "rgba(255,255,255,0.03)",
                    border: done
                      ? "1px solid rgba(16, 185, 129, 0.24)"
                      : "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      gap: "0.8rem",
                    }}
                  >
                    {done ? (
                      <CheckCircle2
                        size={17}
                        color="var(--accent-secondary)"
                        style={{ flexShrink: 0 }}
                      />
                    ) : (
                      <Clock
                        size={17}
                        color="var(--text-secondary)"
                        style={{ flexShrink: 0 }}
                      />
                    )}

                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.8rem",
                        color: "var(--accent)",
                        fontWeight: 700,
                      }}
                    >
                      {slot.time}
                    </span>

                    <span
                      style={{
                        fontSize: "0.92rem",
                        fontWeight: 500,
                        color: "var(--text-primary)",
                      }}
                    >
                      {slot.activity}
                    </span>
                  </div>

                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.75rem",
                      padding: "0.22rem 0.65rem",
                      borderRadius: "999px",
                      backgroundColor: done
                        ? "rgba(16, 185, 129, 0.16)"
                        : "rgba(255,255,255,0.06)",
                      color: done
                        ? "var(--accent-secondary)"
                        : "var(--text-secondary)",
                    }}
                  >
                    {done
                      ? `✓ ${slot.status || "Completed"}`
                      : slot.status || "Pending"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveRoutine;
