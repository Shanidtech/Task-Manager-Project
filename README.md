# TaskFlow — Organize Your Day

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Space+Grotesk&weight=600&size=26&pause=900&color=4C72F2&center=true&vCenter=true&width=760&lines=Plan+your+day+with+clarity;Turn+small+steps+into+steady+progress;Make+room+for+the+work+that+matters." alt="Animated TaskFlow tagline" />

**A calm, responsive, zero-dependency client-side task manager built with semantic HTML5, modern CSS3, and modular ES6+ JavaScript.**

[![GitHub stars](https://img.shields.io/github/stars/Shanidtech/Task-Manager-Project?style=for-the-badge&logo=github&label=Stars)](https://github.com/Shanidtech/Task-Manager-Project/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/Shanidtech/Task-Manager-Project?style=for-the-badge&logo=github&label=Forks)](https://github.com/Shanidtech/Task-Manager-Project/network)
[![Last commit](https://img.shields.io/github/last-commit/Shanidtech/Task-Manager-Project?style=for-the-badge&logo=git&label=Updated)](https://github.com/Shanidtech/Task-Manager-Project/commits/main)

</div>

![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B_Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Storage](https://img.shields.io/badge/Storage-localStorage-4CAF50?style=flat-square)
![API](https://img.shields.io/badge/API-DummyJSON_Quotes-6C63FF?style=flat-square)

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Project Folder Structure](#project-folder-structure)
- [Prerequisites](#prerequisites)
- [Installation and Setup](#installation-and-setup)
- [Running the Application](#running-the-application)
- [Application Screenshots](#application-screenshots)
- [Motion & Interaction](#motion--interaction)
- [External API Integration](#external-api-integration)
- [Data Persistence & Schema](#data-persistence--schema)
- [Application Workflow](#application-workflow)
- [Error Handling and Validation](#error-handling-and-validation)
- [Technical Highlights for Interviews](#technical-highlights-for-interviews)
- [Future Improvements](#future-improvements)
- [Learning Outcomes](#learning-outcomes)
- [Author](#author)
- [License](#license)
- [Acknowledgements](#acknowledgements)

---

## 🎯 Project Overview

**TaskFlow** is a lightweight, browser-based personal task management application designed to help users turn a long to-do list into clear, actionable steps.

### Why It Was Developed
Many modern web apps introduce heavy build tooling and framework overhead for straightforward productivity workflows. TaskFlow was built to demonstrate how clean, maintainable, and accessible a full CRUD web application can be using **pure, dependency-free web standards** (HTML5, CSS3, and native ES6+ JavaScript modules).

### Primary Objectives
- Provide an intuitive, distraction-free workspace for daily task management.
- Persist user tasks locally in the browser without requiring a backend server or database setup.
- Deliver real-time progress tracking and motivational feedback via a live quote integration.
- Demonstrate clean separation of concerns across data, UI rendering, external APIs, and event orchestration.

---

## ✨ Key Features

### Task Management (CRUD)
- **Create Tasks:** Add new tasks up to 120 characters via the task composer form.
- **Edit Tasks:** Update existing task titles inline via a prompt dialog with empty-input validation.
- **Toggle Completion:** Mark tasks as **Complete** or **Pending** with instant visual and status updates.
- **Delete Tasks:** Remove individual tasks from the list.

### Filtering & Live Analytics
- **Status Filtering:** Filter tasks by **All**, **Completed**, or **Pending** with accessible `aria-pressed` state management.
- **Real-Time Statistics:** Live counters for **Total**, **Completed**, and **Pending** tasks.
- **Daily Progress Bar:** Dynamic percentage calculation and animated progress bar in the hero workspace preview.

### Daily Inspiration
- **Quote Integration:** Fetches random inspirational quotes from the DummyJSON Quotes API on load and on demand via the **Refresh quote** button.
- **Graceful Fallback:** Displays a built-in fallback quote if the network request fails.

### Accessibility & UX
- **Semantic HTML & ARIA:** Includes a skip-to-content link, `aria-live="polite"` regions for form feedback and task updates, and descriptive `aria-label` attributes.
- **Safe DOM Rendering:** Task titles are injected using `.textContent` rather than `innerHTML` to prevent Cross-Site Scripting (XSS).

---

## 🛠️ Technology Stack

| Technology | Purpose | Actual Usage in Project |
| :--- | :--- | :--- |
| **HTML5** | Structure & Semantics | Semantic layout (`header`, `main`, `section`, `article`, `aside`, `footer`) and ARIA attributes in `index.html`. |
| **CSS3** | Styling & Layout | Custom properties, responsive layout, and component styling in `css/style.css`. |
| **JavaScript (ES6+ Modules)** | Application Logic | Modular architecture split across `main.js`, `taskService.js`, `ui.js`, and `quoteService.js`. |
| **Web Storage API (`localStorage`)** | Client-Side Persistence | Stores and retrieves the task array under the `taskflow-tasks` key. |
| **Fetch API** | Asynchronous HTTP | Retrieves random quotes from `https://dummyjson.com/quotes/random`. |
| **Web Crypto API** | Unique ID Generation | Uses `crypto.randomUUID()` (with `Date.now()` fallback) for task IDs. |

> **Note:** This project has **no backend**, **no database server**, **no `package.json`**, and **no external npm dependencies**.

---

## 🏗️ Project Architecture

TaskFlow follows a **modular client-side architecture** using native ES6+ modules (`<script type="module" src="js/main.js"></script>`), separating state management, DOM rendering, external API calls, and event coordination:

```mermaid
flowchart TD
    A["index.html (DOM & Entry Point)"] --> B["js/main.js (Controller & Event Listeners)"]
    B --> C["js/taskService.js (State & localStorage CRUD)"]
    B --> D["js/ui.js (DOM Rendering & Statistics)"]
    B --> E["js/quoteService.js (Fetch API Client)"]
    C --> F["Browser localStorage ('taskflow-tasks')"]
    E --> G["DummyJSON Quotes API"]
```

- **`js/main.js`**: Initializes the dashboard, binds form/click event listeners (using event delegation on `#taskList` and `.filter-bar`), and coordinates updates between services and the UI.
- **`js/taskService.js`**: Encapsulates the in-memory `tasks` array, CRUD operations, filtering, statistics calculation, and `localStorage` synchronization.
- **`js/ui.js`**: Handles all DOM manipulation—rendering task items, empty states, statistics counters, progress bar width, active filter states, and validation messages.
- **`js/quoteService.js`**: Isolates the `fetch()` call to the external quote API.

---

## 📁 Project Folder Structure

```text
Task_Manager_Project/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── PULL_REQUEST_TEMPLATE.md
├── css/
│   └── style.css                  # Responsive styles, layout, and motion
├── docs/
│   └── screenshots/
│       └── taskflow-dashboard.webp # Full-page application screenshot
├── js/
│   ├── main.js                    # Application entry point and event orchestration
│   ├── quoteService.js            # External quote API service
│   ├── taskService.js             # Task state and localStorage persistence
│   └── ui.js                      # DOM rendering and UI state updates
├── index.html                     # Main HTML5 document and semantic layout
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── README.md
└── SECURITY.md
```

---

## 📋 Prerequisites

Because TaskFlow uses native ES6+ JavaScript modules (`type="module"`), browsers enforce CORS restrictions on `file://` URLs. To run the project properly, you need:

- A modern web browser (Chrome, Edge, Firefox, or Safari).
- Any local static HTTP server, such as:
  - **VS Code Live Server** extension, **or**
  - **Python** (`python -m http.server`), **or**
  - **Node.js** (`npx serve`)

---

## 🚀 Installation and Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Shanidtech/Task-Manager-Project.git
   ```
2. **Navigate to the project directory**
   ```bash
   cd Task_Manager_Project
   ```
3. **No dependency installation or environment configuration is required.**

---

## ▶️ Running the Application

Start a local static server from the project root directory:

### Option 1: Using VS Code Live Server
1. Open the `Task_Manager_Project` folder in VS Code.
2. Right-click `index.html` and select **Open with Live Server**.

### Option 2: Using Python
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 3: Using Node.js
```bash
npx serve .
```
Then open the local URL printed in your terminal.

---

## 📸 Application Screenshots

<p align="center">
  <img src="docs/screenshots/taskflow-dashboard.webp" alt="TaskFlow full-page dashboard showing the hero area, task progress cards, task list, and daily inspiration section" width="760" />
</p>

<p align="center"><em>TaskFlow desktop workspace — a full-page preview of the current application interface.</em></p>

The screenshot is stored in the repository at <a href="docs/screenshots/taskflow-dashboard.webp">docs/screenshots/taskflow-dashboard.webp</a>. Replace it with a newer capture whenever the interface changes.

## Motion & Interaction

TaskFlow uses restrained motion to make state changes feel clear without distracting from the task list. The README heading above also uses an animated typing SVG; it is decorative and does not affect application functionality.

| Interface element | Motion |
| :--- | :--- |
| Hero copy and workspace preview | Soft fade-and-rise entrance using the `enter` keyframes. |
| Task rows | Brief entrance animation when the list is rendered. |
| Statistics cards | Small hover lift and a soft shadow. |
| Buttons and links | Short hover/press transitions for responsive feedback. |
| Daily progress bar | Smooth width transition as completion changes. |
| Page navigation | Smooth scrolling to the task composer. |

The stylesheet also includes a `prefers-reduced-motion: reduce` rule that disables non-essential animations and transitions for visitors who request reduced motion in their device settings.

---

## 🌐 External API Integration

TaskFlow integrates with the public **DummyJSON Quotes API**—no API key or authentication is required.

- **Endpoint:** `GET https://dummyjson.com/quotes/random`
- **Purpose:** Fetches a random inspirational quote and author for the Daily Inspiration section.
- **Response Fields Used:**
  ```json
  {
    "quote": "Your quote text here.",
    "author": "Author Name"
  }
  ```
- **Error Handling:** If `response.ok` is `false` or the network request fails, `quoteService.js` throws an error and `main.js` displays a built-in fallback quote (`"Your next good idea can start with one small step." — TaskFlow`).

---

## 💾 Data Persistence & Schema

Tasks are persisted in the browser's `localStorage` under the key `taskflow-tasks` as a JSON-serialized array of task objects.

### Task Object Schema

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string \| number` | Unique identifier generated via `crypto.randomUUID()` (falls back to `Date.now()`). |
| `title` | `string` | Trimmed task description (max 120 characters enforced by HTML input). |
| `completed` | `boolean` | Completion status (`false` by default). |

---

## 🔄 Application Workflow

```mermaid
flowchart LR
    A[User Submits Task] --> B{Title Empty?}
    B -- Yes --> C[Show Validation Message & Focus Input]
    B -- No --> D[addTask in taskService.js]
    D --> E[Save to localStorage]
    E --> F[updateDashboard in main.js]
    F --> G[Render Filtered Tasks & Updated Stats]
```

---

## 🛡️ Error Handling and Validation

- **Empty Task Prevention:** `handleAddTask` trims input and blocks empty submissions, displaying `"Give your task a name before adding it."` in `#formMessage`.
- **Edit Validation:** `handleTaskAction` cancels edits if the user dismisses `window.prompt`, and blocks empty strings with `"A task name cannot be empty."`.
- **Safe `localStorage` Parsing:** `loadTasks()` wraps `JSON.parse()` in a `try/catch` block and verifies `Array.isArray(savedTasks)`, safely falling back to `[]` if stored data is corrupted or missing.
- **API Resilience:** `loadQuote()` disables the refresh button during requests, catches network/HTTP errors, and restores button state in a `finally` block.

---

## 💼 Technical Highlights for Interviews

If you are presenting this project in a technical or placement interview, here are the key engineering concepts demonstrated in the codebase:

1. **Modular Architecture without Build Tools:** Clean separation of concerns using native ES6+ `import`/`export` modules (`main.js`, `taskService.js`, `ui.js`, `quoteService.js`).
2. **Event Delegation:** Instead of attaching individual listeners to every task button, a single listener on `#taskList` and `.filter-bar` uses `event.target.closest('[data-action]')` and `closest('[data-filter]')` for efficient DOM event handling.
3. **XSS Prevention:** User-provided task titles are inserted via `.textContent` rather than `innerHTML`, preventing script injection.
4. **Immutable State Updates:** `taskService.js` uses spread syntax, `.map()`, and `.filter()` to update the `tasks` array cleanly before persisting to `localStorage`.
5. **Accessible UI:** Uses semantic landmarks, `aria-live="polite"` status regions, `aria-pressed` filter toggles, and a skip-to-content link.

---

## 🚀 Future Improvements

The following are **proposed enhancements** not currently implemented in the codebase:

- Replace `window.prompt()` with an accessible inline edit input or modal dialog.
- Add task due dates, priority levels, or categories.
- Add a "Clear Completed" bulk action button.
- Add automated unit tests (e.g., with Vitest or Jest) for `taskService.js`.

---

## 📚 Learning Outcomes

- Structuring a multi-file frontend application with native ES6+ modules.
- Managing client-side state and persistence with `localStorage`.
- Implementing CRUD operations, filtering, and derived statistics in pure JavaScript.
- Consuming REST APIs asynchronously with `fetch`, `async/await`, and `try/catch/finally`.
- Building accessible, responsive interfaces with semantic HTML5 and CSS3.

---

## 👤 Author

- **Name:** `[Your Name]`
- **GitHub:** `[Your GitHub Profile URL]`
- **LinkedIn:** `[Your LinkedIn Profile URL]`
- **Email:** `[Your Contact Email]`

---

## 📄 License

A license has not yet been selected for this project.

---

## 🙏 Acknowledgements

- [DummyJSON](https://dummyjson.com/) for providing the free public Quotes API.
- [Shields.io](https://shields.io/) for README technology badges.
