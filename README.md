# UI Integration Cards — OpenUI sample

Demonstrates SAP UI Integration Cards rendered inside **@openuidev/react-lang** (OpenUI) as a library component, composed alongside native components (Stack, Heading, Note).

## Install and run

```sh
npm install
npm run dev
```

Vite picks the first free port starting at 5173. Open the URL it prints to the console (e.g. `http://localhost:5173` or whichever port it selects).

## How it works

OpenUI uses three roles to compose a UI:

| Role | This sample |
|---|---|
| `defineComponent` | `makeUiIntegrationCard()` in `src/ui5Card.tsx`, plus `Heading`, `Note`, `Stack` in `src/App.tsx` |
| `createLibrary` | `createLibrary({ components: [UiIntegrationCard, Heading, Note, Stack], root: "Stack" })` |
| `<Renderer response library>` | `<Renderer response={response} library={library} />` — renders the OpenUI Lang program |

The `response` is a single self-contained OpenUI Lang program exported as one string from `src/spec.ts`, with every card's manifest written inline. This is what an AI model would emit in one shot. The state card references the `artworksData` statement by its bare name — a Ref node the renderer resolves before the card mounts.

### Defining the card in the catalog

`CardElementHost` in `src/ui5Card.tsx` mounts `<ui-integration-card>` and sets its `.manifest` JS property via a ref. Navigation and Submit actions are forwarded via the card's `action` DOM event.

The component's prop schema is `z.object({ manifest: z.any() })`, so the whole manifest object passes through unchanged. It can instead be declared precisely from the card's [json-schema](https://github.com/UI5/manifest/blob/9bebbefd3280e95ed69e652d507c6cae4d6b8994/schema.json#L2090) when the use case needs validation.

### The Lang program

Manifests are written inline in the Lang program (`src/spec.ts`). OpenUI Lang object literals require quoted keys for dotted names (`"sap.app"`, `"sap.card"`), and the manifest is passed as the **positional argument** — `UiIntegrationCard({...})` not `UiIntegrationCard({ manifest: {...} })`:

```text
g1 = UiIntegrationCard({ "sap.app": { ... }, "sap.card": { ... } })
```

## Data handling

There are three options for how the card gets its data:

- The card uses its own data request mechanism, for example a request to a destination.
- The data is inlined in the card definition as static JSON.
- An OpenUI Lang statement supplies the data, and the manifest references it by name.

State data is supplied as a Lang statement that the manifest references by name; the renderer resolves it before the card mounts. The manifest's `artworks` value is the bare identifier `artworksData` (a Ref node), not a quoted string:

```text
// artworksData holds the array as a statement:
artworksData = [ ... ]

// state card — artworks is a bare reference to that statement:
g2 = UiIntegrationCard({ "sap.card": { "data": { "json": { "artworks": artworksData }, ... } }, ... })
```

Set the card's `dataMode` to `Active` before assigning the manifest. The default is `Auto`, which defers rendering until the card scrolls into view, so a card below the fold would otherwise stay empty.

The card can also use its own request. The Products card requests live data from a Northwind destination; a `sap.ui.integration.Host` resolves the destination name to an absolute URL (see `src/ui5Host.ts`), mirroring how a host application provides destinations. This is the card's own data mechanism, fully integrated into the protocol.

```json
"sap.card": {
	"type": "Table",
	"configuration": { "destinations": { "northwind": { "name": "Northwind_V4" } } },
	"data": { "request": { "url": "{{destinations.northwind}}/Products" }, "path": "/value" }
}
```

## Action handling

There are two options for how card actions are handled:

- The card handles its actions, for the cases where the default behavior is needed.
- The component that mounts the card listens for the `action` event and routes the actions as needed. A Submit can be forwarded with its payload to the agent that produces the UI.

```ts
el.addEventListener("action", (event) => {
  const { type, parameters } = event.detail;
  if (type === "Submit") {
    // forward parameters (the form values) to the agent
  }
});
```

## Sample set

The sample ships five cards: inline-data, state-data, a destination request, a List with a Navigation action, and a Submit form.

| Card | Source |
|---|---|
| Highlights — inline data | Table card with data inlined in the manifest |
| Highlights — state data | Table card whose rows resolve from the `artworksData` Lang statement |
| Products — destination data | Table card that requests live data from a Northwind destination resolved by a `sap.ui.integration.Host` |
| List + Navigation | List card with a Navigation action, data inlined; clicking an item shows a toast |
| Acquisition form (Submit) | Object card with a Submit action; the form values are sent to the agent and its response shows as a toast |

> **Note — simulated agent:** `runAgent` in `src/simulated-agent.ts` is a local simulation (fake latency, random reference id, no real backend). It stands in for a real server-side AI agent that would handle card actions in production. Action feedback is shown as a transient toast.

## Versions

This sample targets:

| Package | Version |
|---|---|
| `@openuidev/react-lang` | 1.0.2 |
| `@openuidev/lang-core` | 1.0.2 |
| `zod` | 4 (^4.6.7) |

These libraries are evolving; APIs may change across minor versions.

## Further reading

Documented in the [OpenUI5 Card Explorer](https://ui5.sap.com/test-resources/sap/ui/integration/demokit/cardExplorer/webapp/index.html) under Integrate > Generative UI.

## How to obtain support

[Create an issue](https://github.com/SAP-samples/ui-integration-cards-openui/issues) in this repository if you find a bug or have questions about the content.

For additional support, [ask a question in SAP Community](https://answers.sap.com/questions/ask.html).

## Contributing

If you wish to contribute code, offer fixes or improvements, please send a pull request. Due to legal reasons, contributors will be asked to accept a DCO when they create the first pull request to this project. This happens in an automated fashion during the submission process. SAP uses [the standard DCO text of the Linux Foundation](https://developercertificate.org/).

## License

[![REUSE status](https://api.reuse.software/badge/github.com/SAP-samples/ui-integration-cards-openui)](https://api.reuse.software/info/github.com/SAP-samples/ui-integration-cards-openui)

Copyright 2026 SAP SE or an SAP affiliate company and ui-integration-cards-openui contributors. Please see our [LICENSE](LICENSE) for copyright and license information. Detailed information including third-party components and their licensing/copyright information is available [via the REUSE tool](https://api.reuse.software/info/github.com/SAP-samples/ui-integration-cards-openui).
