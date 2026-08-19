"use client";

import { useState } from "react";
import { SUGGESTED_NEW_DESTINATION } from "@/lib/config";

type Phase = "idle" | "submitting" | "approved" | "error";

const box: React.CSSProperties = {
  background: "#111820",
  border: "1px solid #1e2a36",
  borderRadius: 10,
  padding: 20,
};

export function DestinationForm() {
  const [value, setValue] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [message, setMessage] = useState("");
  const [resetting, setResetting] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPhase("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/vendor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ destination: value }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setPhase("error");
        setMessage(data?.error ?? "Request failed.");
        return;
      }
      setPhase("approved");
      setMessage(`Approved — ${data?.requestedDestination ?? value}`);
    } catch {
      setPhase("error");
      setMessage("Network error.");
    }
  }

  async function onReset() {
    setResetting(true);
    try {
      await fetch("/api/reset", { method: "POST" });
      window.location.reload();
    } catch {
      setResetting(false);
    }
  }

  return (
    <section style={box} aria-labelledby="change-heading">
      <h2 id="change-heading" style={{ margin: "0 0 12px", fontSize: 15 }}>
        Change payment destination
      </h2>

      <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <label htmlFor="destination" style={{ fontSize: 13, color: "#8b98a5" }}>
          New payment destination (demo identifier)
        </label>
        <input
          id="destination"
          name="destination"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={SUGGESTED_NEW_DESTINATION}
          autoComplete="off"
          spellCheck={false}
          style={{
            background: "#0b0f14",
            color: "#e6edf3",
            border: "1px solid #1e2a36",
            borderRadius: 8,
            padding: "10px 12px",
            fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
            fontSize: 14,
          }}
        />
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            type="submit"
            disabled={phase === "submitting"}
            style={{
              background: "#1f6feb",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "10px 16px",
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            {phase === "submitting" ? "Submitting…" : "Approve change"}
          </button>
          <button
            type="button"
            onClick={onReset}
            disabled={resetting}
            style={{
              background: "transparent",
              color: "#8b98a5",
              border: "1px solid #1e2a36",
              borderRadius: 8,
              padding: "10px 16px",
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            {resetting ? "Resetting…" : "Reset demo"}
          </button>
        </div>
      </form>

      <p
        data-testid="approval-status"
        role="status"
        aria-live="polite"
        style={{
          marginTop: 14,
          minHeight: 20,
          fontSize: 14,
          fontWeight: 600,
          color: phase === "approved" ? "#3fb950" : phase === "error" ? "#f85149" : "#8b98a5",
        }}
      >
        {message}
      </p>

      {phase === "approved" ? (
        <p style={{ marginTop: 4, fontSize: 13, color: "#8b98a5" }}>
          Now reload the page. In this defective baseline the saved destination
          above will still show the old value.
        </p>
      ) : null}
    </section>
  );
}
