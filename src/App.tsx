// UI Integration Cards inside OpenUI.
// Creates a library with UiIntegrationCard + native Heading/Note/Stack components,
// then renders the full sample set from the OpenUI Lang program in spec.ts.
import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { defineComponent, createLibrary, Renderer } from "@openuidev/react-lang";
import { z } from "zod/v4";
import { makeUiIntegrationCard } from "./ui5Card";
import { response } from "./spec";
import { AGENT_DESCRIPTION } from "./simulated-agent";

// Native layout components registered so the Lang program can use them.

const Heading = defineComponent({
  name: "Heading",
  description: "A section heading.",
  props: z.object({ text: z.string() }),
  component: ({ props }) => (
    <h3 style={{ font: "600 17px/1.4 system-ui", margin: "24px 0 8px" }}>{props.text}</h3>
  ),
});

const Note = defineComponent({
  name: "Note",
  description: "A plain informational note.",
  props: z.object({ text: z.string() }),
  component: ({ props }) => (
    <p
      style={{
        margin: "0 0 12px",
        padding: "10px 14px",
        background: "#f4f5f6",
        borderRadius: 6,
        fontSize: 13,
        color: "#444",
      }}
    >
      {props.text}
    </p>
  ),
});

// Stack from @openuidev/react-ui/genui-lib is the standard layout container.
// We define a minimal version here to avoid the heavy react-ui import.
const Stack = defineComponent({
  name: "Stack",
  description: "Vertical stack of children.",
  props: z.object({
    children: z.array(z.any()),
    direction: z.enum(["row", "column"]).optional(),
    gap: z.enum(["none", "xs", "s", "m", "l", "xl", "2xl"]).optional(),
  }),
  component: ({ props, renderNode }) => (
    <div
      style={{
        display: "flex",
        flexDirection: props.direction === "row" ? "row" : "column",
        gap: props.gap === "none" ? 0 : props.gap === "xs" ? 4 : props.gap === "s" ? 8 : props.gap === "l" ? 24 : props.gap === "xl" ? 32 : 16,
      }}
    >
      {(props.children as unknown[]).map((child, i) => (
        <div key={i}>{renderNode(child)}</div>
      ))}
    </div>
  ),
});

/** Transient toast: appears on message, auto-dismisses after 3.5s. */
function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    timerRef.current = setTimeout(onDone, 3500);
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, [message, onDone]);

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        bottom: 32,
        left: "50%",
        transform: "translateX(-50%)",
        background: "#333",
        color: "#fff",
        padding: "10px 20px",
        borderRadius: 6,
        fontSize: 14,
        boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
        zIndex: 9999,
        maxWidth: 480,
        textAlign: "center",
      }}
    >
      {message}
    </div>
  );
}

export default function App() {
  const [toast, setToast] = useState<string | null>(null);

  const handleNavigate = useCallback((id: string | null, params: Record<string, unknown>) => {
    const title = (params["title"] as string) || id || JSON.stringify(params);
    setToast(`Opened artwork: ${title}`);
  }, []);

  const handleAgentLog = useCallback((line: string) => {
    setToast(line);
  }, []);

  // Create the card component with callbacks captured (avoids React context crossing the lib boundary).
  const UiIntegrationCard = useMemo(
    () => makeUiIntegrationCard({ onNavigate: handleNavigate, onAgentLog: handleAgentLog }),
    [handleNavigate, handleAgentLog],
  );

  const library = useMemo(
    () => createLibrary({ components: [UiIntegrationCard, Heading, Note, Stack], root: "Stack" }),
    [UiIntegrationCard],
  );

  return (
    <div style={{ padding: 24, maxWidth: 1000, margin: "0 auto", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ font: "700 24px/1.3 system-ui", marginBottom: 4 }}>UI5 Cards inside OpenUI</h1>
      <p style={{ color: "#666", fontSize: 14, marginBottom: 32 }}>
        {AGENT_DESCRIPTION}
      </p>

      <Renderer response={response} library={library} />

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
