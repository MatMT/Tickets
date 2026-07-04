# Rifary - AI Agents & Developers Guide 🤖🛠️

This document provides critical architectural context, behavioral constraints, and implementation guidelines for AI Agents (LLMs, coding assistants) and human developers modifying or extending the **Rifary** codebase.

---

## 1. Project Identity & Architecture

* **Project Name**: Rifary.
* **Application Type**: High-volume raffle ticket generator with exact physical paper layout control ("Paper-First" philosophy).
* **Tech Stack**:
  * **HTML5**: Single-page structure in `index.html`.
  * **CSS3**: Tailwind CSS via CDN + custom design rules and print engine in `index.css`.
  * **JavaScript (ES6+)**: Vanilla JS in `app.js`.
* **Zero-Dependency Rule**: Do NOT introduce Node.js build steps, npm packages, Webpack, Vite, or external frontend frameworks (React, Vue, etc.) unless explicitly instructed by the user. The application MUST remain runnable directly from `index.html` in any browser or static file server.

---

## 2. Core Architectural Systems & Rules

### 📐 A. Paper-First & Print Precision (`@media print`)
The core value proposition of Rifary is guaranteed physical print precision across **Letter (Carta)**, **A4**, and **Legal (Oficio)** formats without row cutting or overflow.
1. **Never Shrink Sheets**: In `index.css`, `.page-sheet` has `flex-shrink: 0 !important;`. Never allow flexbox or grid containers to compress physical page heights in screen or print mode.
2. **Print Container Whitelisting**: In `index.css` under `@media print`, all parent wrappers (`html, body, main, section, #printable-area, .print-area`) MUST have `background: white !important; background-color: white !important; display: block !important; margin: 0 !important; padding: 0 !important;`.
   * *Why?* In screen mode, `<section>` uses `bg-slate-950` (dark slate). If `-webkit-print-color-adjust: exact` is enabled without forcing white backgrounds on parent containers, Chrome will print dark gray/black pages whenever there is a margin or page break gap between sheets.
3. **No Inter-Sheet Spacing in Print**: In screen mode, `#printable-area` uses Tailwind spacing (`space-y-10 pb-20`). In `@media print`, `#printable-area > * { margin: 0 !important; padding: 0 !important; }` MUST be preserved. Inter-sheet margins in print mode cause Chrome to push margins onto new pages, resulting in phantom black/blank pages.
4. **Last Sheet Break Reset**: Always preserve `.page-sheet:last-child { page-break-after: auto !important; break-after: auto !important; }` to prevent an empty trailing page at the end of print jobs.

### ⚡ B. Asynchronous Procedural Rendering (Anti-Freeze Engine)
Generating hundreds of tickets with complex HTML strings can cause main thread locking and "Page Unresponsive" browser crashes if done synchronously.
1. **Chunked Processing**: `renderTickets()` in `app.js` is an `async` function. It iterates through pages and MUST yield execution to the browser event loop every 3 pages:
   ```javascript
   if (page > 0 && page % 3 === 0) {
       if (badge) badge.textContent = `⚡ Generando... ${Math.round(((page + 1) / totalPages) * 100)}%`;
       await new Promise(resolve => setTimeout(resolve, 0));
   }
   ```
   *Do NOT revert this to a synchronous loop.*
2. **Concurrency Control (`renderJobId`)**: Rapid user input (e.g., typing in title fields) can trigger multiple concurrent `renderTickets()` calls. Always increment `renderJobId` at the start of rendering and verify `if (currentJobId !== renderJobId) return;` inside and after loops to abort stale render jobs immediately.
3. **Safe Printing (`printTalonario`)**: If the user clicks print while `isGenerating === true`, set `printRequestedAfterRender = true` and let the async loop trigger `window.print()` upon completion.

### 🔢 C. Numbering Modes & Math Clamping
1. **Two Modes**: `'qty'` (by total quantity) and `'range'` (by target end number).
2. **Strict Limit**: To maintain UI fluidity and browser stability, ticket generation is strictly capped at **500 tickets per generation**.
3. **Synchronization**: Whenever `startNum`, `totalTickets`, or `endNum` is modified via input listeners or helper functions, keep all three values synchronized and clamp `totalTickets` between `1` and `500`:
   ```javascript
   state.totalTickets = Math.min(Math.max(calculatedTotal, 1), 500);
   state.endNum = state.startNum + state.totalTickets - 1;
   ```

### ✨ D. Paper Optimization Assistant (`fillCurrentSheet`)
1. When rendering, calculate remaining slots on the final physical page:
   `const remainder = state.totalTickets % ticketsPerPage;`
2. If `remainder > 0 && state.totalTickets < 500`, calculate `missing = ticketsPerPage - remainder` and display optional quick-action buttons (`#btn-fill-sheet` and `#preview-btn-fill`).
3. Clicking these buttons invokes `fillCurrentSheet()`, which adds the exact number of tickets required to reach 100% sheet density without wasted paper.

### 🖨️ E. Dynamic PDF Naming
When users select "Save as PDF" (Guardar como PDF) in browser print dialogs, the operating system uses `document.title` as the default filename.
1. In `updateSequenceInfo()`, ALWAYS update `document.title` dynamically:
   ```javascript
   const cleanTitle = (state.title || 'Rifary').trim().replace(/[\\/:*?"<>|]/g, '-');
   document.title = `${cleanTitle} (Boletos ${startStr} al ${endStr})`;
   ```
2. Sanitize filenames by replacing invalid OS filename characters (`/`, `\`, `:`, `*`, `?`, `"`, `<`, `>`, `|`) with hyphens.

### 💾 F. State Management & LocalStorage
1. **Global State**: All project parameters are stored in the global `state` object in `app.js`.
2. **Persistence**: Call `autoSaveCurrentState()` after any meaningful state change.
3. **Resetting (`createNewTalonario`)**: When starting a fresh project, prompt for user confirmation, reset `state` to default properties, update all DOM input elements, clear base64 logo previews, and trigger `renderTickets()`.

---

## 3. UI Aesthetics & Styling Guidelines

* **Theme**: Modern dark mode with glassmorphic accents (`bg-slate-900/80 backdrop-blur-md`, `border-slate-800`).
* **Typography**: Clean sans-serif fonts (Inter / Outfit).
* **Icons**: Uses Lucide icons (`<i data-lucide="...">`). **IMPORTANT**: Whenever you dynamically inject or modify HTML containing Lucide attributes in DOM nodes, you MUST call `lucide.createIcons();` afterwards so the SVG icons render properly.
* **Custom Colors**: Supports predefined theme tokens (`emerald`, `blue`, `rose`, `amber`, `slate`) and custom hex colors applied via inline styles in ticket cards.

---

## 4. Agent Tool Usage Rules

When editing or investigating this codebase, agents must strictly adhere to these instructions:
1. **No Bash File Manipulation**: NEVER run `cat` inside a bash command to create a new file or append to an existing file. Use `write_to_file`, `replace_file_content`, or `multi_replace_file_content`.
2. **No Generic Terminal Search/View**: Do NOT use `ls` for listing, `cat` for viewing, `grep` for finding, or `sed` for replacing in bash. Use `list_dir`, `view_file`, `grep_search`, and file editing tools.
3. **Tool Call Reflection**: Before making tool calls, think and explicitly evaluate if a more specific tool exists for the task at hand.
