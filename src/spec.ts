// OpenUI Lang program for the full sample set, as one self-contained string.
//
// This is the whole spec: the model would emit exactly this. Every card's
// manifest is written inline. The state card (g2) references the `artworksData`
// statement by its bare name — a Ref node the renderer resolves to the array
// before the card mounts (OpenUI-native state data). Dotted manifest keys are
// quoted ("sap.app", "sap.card") so the parser reads them as literal names.
//
// Manifests are passed as the positional argument: UiIntegrationCard({ ... }).

export const response = `
artworksData = [
  { "title": "A Sunday on La Grande Jatte — 1884", "artist": "Georges Seurat", "date": "1884–86", "dept": "European Painting", "medium": "Oil on canvas", "status": "On view", "state": "Success" },
  { "title": "Nighthawks", "artist": "Edward Hopper", "date": "1942", "dept": "American Art", "medium": "Oil on canvas", "status": "On view", "state": "Success" },
  { "title": "The Bedroom", "artist": "Vincent van Gogh", "date": "1889", "dept": "European Painting", "medium": "Oil on canvas", "status": "On view", "state": "Success" },
  { "title": "American Gothic", "artist": "Grant Wood", "date": "1930", "dept": "American Art", "medium": "Oil on beaverboard", "status": "In storage", "state": "None" },
  { "title": "The Old Guitarist", "artist": "Pablo Picasso", "date": "1903–04", "dept": "European Painting", "medium": "Oil on panel", "status": "On view", "state": "Success" },
  { "title": "Water Lilies", "artist": "Claude Monet", "date": "1906", "dept": "European Painting", "medium": "Oil on canvas", "status": "In storage", "state": "None" }
]

s1 = Heading("Inline manifest and inline data")
g1 = UiIntegrationCard({
  "_version": "1.65.0",
  "sap.app": { "id": "artic.highlights.inline", "type": "card" },
  "sap.card": {
    "type": "Table",
    "header": { "title": "Collection Highlights", "subtitle": "Curated artworks — data inlined in the manifest", "icon": { "src": "sap-icon://course-book" } },
    "data": { "json": { "artworks": [
      { "title": "A Sunday on La Grande Jatte — 1884", "artist": "Georges Seurat", "date": "1884–86", "dept": "European Painting", "medium": "Oil on canvas", "status": "On view", "state": "Success" },
      { "title": "Nighthawks", "artist": "Edward Hopper", "date": "1942", "dept": "American Art", "medium": "Oil on canvas", "status": "On view", "state": "Success" },
      { "title": "The Bedroom", "artist": "Vincent van Gogh", "date": "1889", "dept": "European Painting", "medium": "Oil on canvas", "status": "On view", "state": "Success" },
      { "title": "American Gothic", "artist": "Grant Wood", "date": "1930", "dept": "American Art", "medium": "Oil on beaverboard", "status": "In storage", "state": "None" },
      { "title": "The Old Guitarist", "artist": "Pablo Picasso", "date": "1903–04", "dept": "European Painting", "medium": "Oil on panel", "status": "On view", "state": "Success" },
      { "title": "Water Lilies", "artist": "Claude Monet", "date": "1906", "dept": "European Painting", "medium": "Oil on canvas", "status": "In storage", "state": "None" }
    ] }, "path": "/artworks" },
    "content": { "row": { "columns": [
      { "title": "Artwork", "value": "{title}" },
      { "title": "Artist", "value": "{artist}" },
      { "title": "Date", "value": "{date}", "hAlign": "End" },
      { "title": "Department", "value": "{dept}" },
      { "title": "Status", "value": "{status}", "state": "{state}" }
    ] } }
  }
})

s2 = Heading("Inline manifest, data in a state object")
g2 = UiIntegrationCard({
  "_version": "1.65.0",
  "sap.app": { "id": "artic.highlights.state", "type": "card" },
  "sap.card": {
    "type": "Table",
    "header": { "title": "Collection Highlights", "subtitle": "Curated artworks — data from a state object", "icon": { "src": "sap-icon://course-book" } },
    "data": { "json": { "artworks": artworksData }, "path": "/artworks" },
    "content": { "row": { "columns": [
      { "title": "Artwork", "value": "{title}" },
      { "title": "Artist", "value": "{artist}" },
      { "title": "Date", "value": "{date}", "hAlign": "End" },
      { "title": "Department", "value": "{dept}" },
      { "title": "Status", "value": "{status}", "state": "{state}" }
    ] } }
  }
})

sDest = Heading("Card data request — a destination resolved by the host")
gDest = UiIntegrationCard({
  "_version": "1.65.0",
  "sap.app": { "id": "northwind.products", "type": "card" },
  "sap.card": {
    "type": "Table",
    "configuration": { "destinations": { "northwind": { "name": "Northwind_V4" } } },
    "header": { "title": "Products", "subtitle": "Live data from a destination", "icon": { "src": "sap-icon://product" } },
    "data": { "request": { "url": "{{destinations.northwind}}/Products" }, "path": "/value" },
    "content": { "maxItems": 6, "row": { "columns": [
      { "title": "Product", "value": "{ProductName}" },
      { "title": "Unit price", "value": "{UnitPrice} USD", "hAlign": "End" },
      { "title": "In stock", "value": "{UnitsInStock}", "hAlign": "End" }
    ] } }
  }
})

s3 = Heading("List card — Navigation action, inline object data")
g3 = UiIntegrationCard({
  "_version": "1.65.0",
  "sap.app": { "id": "artic.list.inline", "type": "card" },
  "sap.card": {
    "type": "List",
    "header": { "title": "Impressionist Highlights", "subtitle": "Click an item to navigate — data inlined in manifest", "icon": { "src": "sap-icon://picture" } },
    "data": { "json": { "artworks": [
      { "id": "in-bathers", "title": "Bathers at Asnières", "artist": "Georges Seurat", "dept": "European Painting" },
      { "id": "in-starrynight", "title": "The Starry Night", "artist": "Vincent van Gogh", "dept": "European Painting" },
      { "id": "in-luncheon", "title": "Luncheon of the Boating Party", "artist": "Pierre-Auguste Renoir", "dept": "European Painting" },
      { "id": "in-dancecity", "title": "Dance at Le Moulin de la Galette", "artist": "Pierre-Auguste Renoir", "dept": "European Painting" },
      { "id": "in-haystacks", "title": "Haystacks (End of Summer)", "artist": "Claude Monet", "dept": "European Painting" }
    ] }, "path": "/artworks" },
    "content": { "item": {
      "title": "{title}",
      "description": "{artist}",
      "info": { "value": "{dept}" },
      "actions": [ { "type": "Navigation", "parameters": { "artworkId": "{id}", "title": "{title}", "artist": "{artist}" } } ]
    } }
  }
})

s4 = Heading("Submit action — form demo")
noteSubmit = Note("Simulated agent: clicking \\"Submit for review\\" routes form values through the host to runAgent; the agent's response appears as a toast.")
g4 = UiIntegrationCard({
  "_version": "1.65.0",
  "sap.app": { "id": "artic.acquisition.submit", "type": "card" },
  "sap.card": {
    "type": "Object",
    "header": { "title": "Propose an Acquisition", "subtitle": "Submit action routes through host → runAgent → agent log", "icon": { "src": "sap-icon://add-document" } },
    "content": { "groups": [ { "title": "Proposal", "items": [
      { "id": "artworkTitle", "label": "Artwork title", "type": "Input", "placeholder": "e.g. Water Lilies" },
      { "id": "department", "label": "Department", "type": "ComboBox", "placeholder": "Select a department", "item": { "path": "/departments", "template": { "key": "{key}", "title": "{title}" } } },
      { "id": "priority", "label": "Priority", "type": "ComboBox", "placeholder": "Select priority", "item": { "path": "/priorities", "template": { "key": "{key}", "title": "{title}" } } }
    ] } ] },
    "data": { "json": {
      "departments": [
        { "key": "american", "title": "Arts of the Americas" },
        { "key": "modern", "title": "Modern Art" },
        { "key": "european", "title": "Painting and Sculpture of Europe" }
      ],
      "priorities": [
        { "key": "high", "title": "High" },
        { "key": "medium", "title": "Medium" },
        { "key": "low", "title": "Low" }
      ]
    } },
    "footer": { "actionsStrip": [ { "text": "Submit for review", "buttonType": "Emphasized", "actions": [
      { "type": "Submit", "parameters": { "artworkTitle": "{form>/artworkTitle}", "department": "{form>/department/key}", "priority": "{form>/priority/key}" } }
    ] } ] }
  }
})

root = Stack([s1, g1, s2, g2, sDest, gDest, s3, g3, s4, noteSubmit, g4])
`;
