<div align="center">

# TaskFlow

<p><strong>Plan your day with clarity. Turn small steps into steady progress.</strong></p>

<img src="https://readme-typing-svg.demolab.com?font=Inter&weight=500&size=18&pause=1000&color=4C72F2&center=true&vCenter=true&width=640&lines=Semantic+HTML5+%C2%B7+Modern+CSS3+%C2%B7+Modular+ES6%2B+JavaScript;Zero-Dependency+Client-Side+Task+Management;Offline-Ready+localStorage+Persistence+%26+Live+Inspiration" alt="TaskFlow Subtitle" />

<br />

<img src="docs/screenshots/taskflow-dashboard.png" alt="TaskFlow Application Dashboard" width="100%" />

<br /><br />

<p>
  <strong>TaskFlow</strong> is a calm, responsive, zero-dependency client-side task manager built with semantic HTML5, modern CSS3, and modular ES6+ JavaScript. It turns a cluttered to-do list into clear, actionable steps with instant browser persistence, real-time progress tracking, and daily motivational quotes.
</p>

<p>
  <img src="https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-Responsive-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript ES6+ Modules" />
  <img src="https://img.shields.io/badge/Storage-localStorage-2EA44F?style=for-the-badge&logo=googlechrome&logoColor=white" alt="localStorage" />
  <img src="https://img.shields.io/badge/API-DummyJSON_Quotes-6C63FF?style=for-the-badge&logo=fastapi&logoColor=white" alt="DummyJSON API" />
</p>

<p>
  <a href="https://github.com/Shanidtech/Task-Manager-Project/stargazers">
    <img src="https://img.shields.io/github/stars/Shanidtech/Task-Manager-Project?style=flat-square&logo=github&label=Stars" alt="GitHub Stars" />
  </a>
  <a href="https://github.com/Shanidtech/Task-Manager-Project/network/members">
    <img src="https://img.shields.io/github/forks/Shanidtech/Task-Manager-Project?style=flat-square&logo=github&label=Forks" alt="GitHub Forks" />
  </a>
  <a href="https://github.com/Shanidtech/Task-Manager-Project/commits/main">
    <img src="https://img.shields.io/github/last-commit/Shanidtech/Task-Manager-Project?style=flat-square&logo=git&label=Last%20Commit" alt="Last Commit" />
  </a>
</p>

<p>
  <sub>
    <a href="#project-overview">Overview</a> ·
    <a href="#key-features">Features</a> ·
    <a href="#technology-stack">Tech Stack</a> ·
    <a href="#project-architecture">Architecture</a> ·
    <a href="#application-screenshots">Screenshots</a> ·
    <a href="#installation-and-setup">Installation</a> ·
    <a href="#running-the-application">Usage</a> ·
    <a href="#author">Author</a>
  </sub>
</p>

</div>

---

## Project Overview

**TaskFlow** is a lightweight, browser-based personal task management application designed to help users organize their daily work without distraction.

- **Problem Solved:** Eliminates the setup overhead and visual noise of heavy productivity suites by providing an instant, focused workspace directly in the browser.
- **Core Purpose:** Demonstrates how a complete, accessible CRUD application can be engineered using pure web standards—without frameworks, build tools, or a backend server.

---

## Key Features

| Category | Implemented Capabilities |
| :--- | :--- |
| **Task Management (CRUD)** | Create tasks (up to 120 characters), edit titles inline via prompt with empty-input validation, toggle **Complete / Pending** status, and delete tasks. |
| **Filtering & Analytics** | Filter tasks by **All**, **Completed**, or **Pending** with `aria-pressed` state tracking; live **Total**, **Completed**, and **Pending** counters. |
| **Progress Tracking** | Dynamic daily completion percentage and animated progress bar in the hero workspace preview. |
| **Daily Inspiration** | Fetches random quotes from the DummyJSON Quotes API on load and on demand via **Refresh quote**, with a built-in fallback quote if offline. |
| **Accessibility & Security** | Skip-to-content link, `aria-live="polite"` status regions, semantic landmarks, and XSS-safe `.textContent` rendering. |

---

## Technology Stack

| Technology | Role | Actual Usage in Project |
| :--- | :--- | :--- |
| **HTML5** | Structure & Semantics | Semantic landmarks (`header`, `main`, `section`, `article`, `aside`, `footer`) and ARIA attributes in `index.html`. |
| **CSS3** | Styling & Layout | Custom properties, responsive grid/flex layouts, and component styling in `css/style.css`. |
| **JavaScript (ES6+ Modules)** | Application Logic | Native `<script type="module">` architecture split across `main.js`, `taskService.js`, `ui.js`, and `quoteService.js`. |
| **Web Storage API** | Client-Side Persistence | Stores and retrieves the task list under the `taskflow-tasks` key in `localStorage`. |
| **Fetch API** | Asynchronous HTTP | Retrieves random quotes from `https://dummyjson.com/quotes/random`. |
| **Web Crypto API** | ID Generation | Uses `crypto.randomUUID()` (with `Date.now()` fallback) for unique task identifiers. |

> **Zero-Dependency Note:** TaskFlow has no backend server, no database, no `package.json`, and no external npm dependencies.

---

## Project Architecture

TaskFlow follows a **modular client-side architecture** using native ES6+ modules, cleanly separating state management, DOM rendering, external API calls, and event orchestration:

```mermaid
flowchart TD
    A["index.html (DOM & Entry Point)"] --> B["js/main.js (Controller & Event Delegation)"]
    B --> C["js/taskService.js (State & localStorage CRUD)"]
    B --> D["js/ui.js (DOM Rendering & Statistics)"]
    B --> E["js/quoteService.js (Fetch API Client)"]
    C --> F["Browser localStorage ('taskflow-tasks')"]
    E --> G["DummyJSON Quotes API"]
```

- **`js/main.js`** — Initializes the dashboard, binds form and delegated click listeners (`#taskList`, `.filter-bar`), and coordinates updates between services and the UI.
- **`js/taskService.js`** — Manages the in-memory `tasks` array, CRUD operations, filtering, statistics calculation, and `localStorage` synchronization.
- **`js/ui.js`** — Handles all DOM updates: task list rendering, empty states, statistics counters, progress bar width, active filter states, and validation messages.
- **`js/quoteService.js`** — Isolates the `fetch()` request to the DummyJSON Quotes API.

---

## Application Screenshots

<div align="center">
  <img src="docs/screenshots/taskflow-dashboard.png" alt="TaskFlow Dashboard View" width="100%" />
  <p><em>TaskFlow dashboard showing the hero progress preview, live task statistics, task composer, filter bar, and daily quote card.</em></p>
</div>

---

## Installation and Setup

Clone the repository and navigate into the project directory:

```bash
git clone https://github.com/Shanidtech/Task-Manager-Project.git
cd Task-Manager-Project
```

No package installation or build step is required.

---

## Running the Application

Because TaskFlow uses native ES6+ modules (`<script type="module">`), serve the project over a local HTTP server rather than opening `index.html` directly via `file://`:

### Option 1: VS Code Live Server
1. Open the `Task-Manager-Project` folder in Visual Studio Code.
2. Right-click `index.html` and select **Open with Live Server**.

### Option 2: Python HTTP Server
```bash
python -m http.server 5500
```
Then open `http://localhost:5500` in your browser.

---

## Data Persistence and API

- **`localStorage` Persistence:** Tasks are serialized as JSON under the `taskflow-tasks` key. Each task object stores `{ id, title, completed }`. Invalid or missing storage data safely defaults to an empty array.
- **DummyJSON Quotes API:** `quoteService.js` fetches from `https://dummyjson.com/quotes/random`. If the request fails or the user is offline, `main.js` displays a built-in fallback quote without interrupting task management.

---

## Technical Highlights

- **ES6+ Modules without Bundlers:** Native `import`/`export` separation of concerns.
- **Event Delegation:** Single listeners on `#taskList` and `.filter-bar` using `event.target.closest(...)` for efficient DOM handling.
- **XSS-Safe Rendering:** User-entered task titles are inserted via `.textContent` instead of `innerHTML`.
- **Immutable State Updates:** `taskService.js` uses spread syntax, `.map()`, and `.filter()` before persisting to `localStorage`.
- **Asynchronous Error Handling:** `async/await` with `try/catch/finally` for quote loading and button disable states.
- **Accessibility:** Semantic HTML5 landmarks, `aria-live="polite"` regions, `aria-pressed` filter buttons, and a skip-to-content link.

---

## Future Improvements

The following are **planned enhancements** not yet implemented in the codebase:

- Replace `window.prompt()` with an accessible inline edit input or modal dialog.
- Add task due dates, priority levels, or custom categories.
- Add a **Clear Completed** bulk action button.
- Add automated unit tests for `taskService.js`.

---

## Author

- **Name:** `[Your Name]`
- **GitHub:** [https://github.com/Shanidtech](https://github.com/Shanidtech)
- **LinkedIn:** `[Your LinkedIn Profile URL]`
- **Email:** `[Your Contact Email]`

---

## License

A license has not yet been selected for this project.
