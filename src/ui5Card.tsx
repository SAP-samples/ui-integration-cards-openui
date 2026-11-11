// UI Integration Card host for OpenUI.
// Mounts <ui-integration-card> via a ref (JS property, not stringified attribute)
// and routes the card's `action` event to the host callbacks.
import { createElement, useEffect, useRef } from "react";
import { defineComponent } from "@openuidev/react-lang";
import { z } from "zod/v4";
import { runAgent } from "./simulated-agent";
import { attachHost } from "./ui5Host";

// Declare the SAP UI5 custom element for JSX.
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "ui-integration-card": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

/**
 * Guard the manifest value: accept a plain object, reject null/array/primitives.
 * OpenUI Lang evaluates Obj AST nodes to plain JS objects before passing props,
 * so the input is always an object — never a JSON string.
 */
function resolveManifest(raw: unknown): Record<string, unknown> | null {
  if (!raw) return null;
  if (typeof raw === "object" && !Array.isArray(raw)) {
    return raw as Record<string, unknown>;
  }
  return null;
}

/** Internal host: mounts the custom element via ref and wires action events. */
function CardElementHost({
  manifest,
  onNavigate,
  onAgentLog,
}: {
  manifest: unknown;
  onNavigate?: (id: string | null, params: Record<string, unknown>) => void;
  onAgentLog?: (line: string) => void;
}) {
  const ref = useRef<HTMLElement>(null);

  // Resolve once per manifest change; the element needs an object for Object/Form cards.
  const resolved = resolveManifest(manifest);

  // Mount the manifest as a JS property, once per resolved value.
  //
  // dataMode="Active" is load-bearing: the card's default dataMode is "Auto",
  // which defers manifest processing until the card scrolls into the viewport
  // (via an IntersectionObserver). A card below the fold on load — e.g. the last
  // card in a long Stack — stays inactive and renders as an empty "Card" shell
  // until scrolled to. Forcing "Active" processes the manifest immediately,
  // independent of scroll position, so every card renders on load.
  useEffect(() => {
    const el = ref.current as (HTMLElement & { manifest?: unknown; dataMode?: string }) | null;
    if (!el || !resolved) return;
    // Short-circuit: skip re-assignment when the object reference is unchanged.
    if (el.manifest === resolved) return;
    // Attach the host first and await it, so a card that requests a destination
    // can resolve it before the manifest assignment kicks off the data request.
    let cancelled = false;
    void attachHost(el).then(() => {
      if (cancelled) return;
      el.dataMode = "Active";
      el.manifest = resolved;
    });
    return () => {
      cancelled = true;
    };
  }, [resolved]);

  // Wire the action DOM event: Navigation → navigate log, Submit → runAgent.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    async function handleAction(event: Event) {
      const detail = (event as CustomEvent).detail ?? {};
      // Public shape puts type/parameters on detail directly; this bundle nests under mParameters.
      const mp = (detail.mParameters ?? detail) as Record<string, unknown>;
      const type = mp["type"] as string | undefined;
      const parameters = (mp["parameters"] ?? {}) as Record<string, unknown>;

      if (type === "Navigation") {
        onNavigate?.((parameters["artworkId"] as string | null) ?? null, parameters);
        return;
      }
      if (type === "Submit") {
        const res = await runAgent({ type, parameters, source: "openui-card" });
        onAgentLog?.(res.message);
      }
    }

    el.addEventListener("action", handleAction);
    return () => el.removeEventListener("action", handleAction);
  }, [onNavigate, onAgentLog]);

  return (
    <div style={{ maxWidth: 600 }}>
      {createElement("ui-integration-card", { ref })}
    </div>
  );
}

/**
 * Create the UiIntegrationCard OpenUI component with action callbacks captured.
 *
 * The manifest prop is loose (z.any) so the whole object passes through
 * unchanged; it can be declared precisely from the card json-schema when the
 * use case needs validation.
 *
 * @param onNavigate - called when a Navigation action fires
 * @param onAgentLog - called with the agent's response message
 *
 * @example
 * const card = makeUiIntegrationCard({ onNavigate: console.log, onAgentLog: console.log });
 * const library = createLibrary({ components: [card, ...], root: "Stack" });
 */
export function makeUiIntegrationCard(opts: {
  onNavigate?: (id: string | null, params: Record<string, unknown>) => void;
  onAgentLog?: (line: string) => void;
}) {
  return defineComponent({
    name: "UiIntegrationCard",
    description: "A SAP UI Integration Card, rendered from a verbatim sap.card manifest.",
    props: z.object({ manifest: z.any() }),
    component: ({ props }) => (
      <CardElementHost
        manifest={props.manifest}
        onNavigate={opts.onNavigate}
        onAgentLog={opts.onAgentLog}
      />
    ),
  });
}
