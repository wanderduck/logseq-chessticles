# Logseq Plugin Creation Documentation

This document synthesizes key information from the official Logseq Plugin documentation, providing a reference guide for creating and interacting with Logseq plugins.

## 1. Architecture Overview
Logseq plugins run inside sandboxed `<iframe>` elements to ensure security and stability. They interact with the host Logseq application via an asynchronous RPC (Remote Procedure Call) protocol provided by the `@logseq/libs` SDK. While TypeScript is standard, plugins can be built using any web technology (React, Vue, Vanilla JS).

## 2. Quick Start & Setup
1. **Prerequisites**: Node.js, Logseq Desktop App.
2. **Developer Mode**: Enable Developer Mode in Logseq (Settings > Advanced) to access the Plugins menu.
3. **Manifest (`package.json`)**: Requires a specific `logseq` block:
   ```json
   "logseq": {
     "id": "logseq-my-plugin",
     "title": "My Plugin Title",
     "icon": "./icon.svg",
     "description": "Plugin description"
   }
   ```
4. **Lifecycle**: Initialize the plugin using the `logseq.ready()` hook, which fires when the RPC bridge connects.
   ```typescript
   import '@logseq/libs';
   async function main() {
     console.log('Plugin loaded!');
   }
   logseq.ready(main).catch(console.error);
   ```

## 3. Core API Namespaces
The `@logseq/libs` SDK exposes several namespaces:
* **`logseq.App`**: Controls app-level interactions, messages (`showMsg`), themes, command palette registration, shortcuts, and routing events.
* **`logseq.Editor`**: Core outliner manipulation. Used to query blocks (`getBlock`), update blocks, manage selection, and register slash commands.
* **`logseq.DB`**: Database access to the underlying DataScript/Datalog store. Queries are executed via `logseq.DB.datascriptQuery` or `logseq.DB.q`.

## 4. UI Components & Rendering
Plugins can inject UI in several ways, but because they run in an iframe, direct DOM event binding requires specific patterns.
* **Injected UI (`logseq.provideUI`)**: Injects HTML into the Logseq DOM. You must bind events using `logseq.provideModel()` and `data-on-click` attributes.
  ```typescript
  logseq.provideModel({ handleAction() { /* ... */ } });
  logseq.provideUI({
    key: "my-ui",
    path: "#app-container",
    template: `<button data-on-click="handleAction">Click</button>`
  });
  ```
* **Slot Injection (`logseq.App.registerUIItem`)**: Injects buttons into standard slots like the `toolbar`.
* **Main UI (`logseq.showMainUI()`)**: Renders the plugin's root `index.html` (e.g., a React SPA) over the Logseq interface (for modals or complex interfaces).
* **Macro Renderers (`logseq.App.onMacroRendererSlotted`)**: Allows plugins to hijack rendering for specific syntax blocks (e.g., `{{renderer :chess_board}}`), making it ideal for rendering dynamic blocks like a chessboard inline.

## 5. Settings System
Logseq has a declarative settings system that automatically builds a GUI for user configuration.
* **Schema Definition**: Define a schema array using `logseq.useSettingsSchema(schema)`.
* **Access Settings**: Access the current config via the `logseq.settings` object.
* **Reactivity**: Listen for user changes with `logseq.onSettingsChanged(callback)`.

## 6. Teardown
* Use **`logseq.beforeunload(callback)`** to cleanly unregister listeners, intervals, and unmount React roots before the plugin is deactivated or reloaded.

---
*Reference for building `logseq-chessticles`*
