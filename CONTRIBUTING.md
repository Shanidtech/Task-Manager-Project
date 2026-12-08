# Contributing to TaskFlow

Thank you for your interest in contributing to **TaskFlow**! We welcome bug reports, feature suggestions, and pull requests that improve code quality, accessibility, and user experience.

## Development Setup

1. Fork the repository and clone your fork locally:
   ```bash
   git clone <your-fork-url>
   cd Task_Manager_Project
   ```
2. Start a local static HTTP server (required for ES6+ modules):
   ```bash
   python -m http.server 8000
   ```
   Or use the **VS Code Live Server** extension.
3. Open `http://localhost:8000` in your browser.

## Branching Recommendations

- Create a new branch from `main` for each change:
  - `feature/<short-description>` for new features
  - `fix/<short-description>` for bug fixes
  - `docs/<short-description>` for documentation updates

## Commit Message Conventions

Use clear, concise commit messages in the imperative mood:

- `feat: add inline task editing`
- `fix: handle empty localStorage gracefully`
- `docs: update README with architecture diagram`

## Code Quality Expectations

- Keep the project **dependency-free** (pure HTML5, CSS3, and ES6+ JavaScript modules).
- Maintain separation of concerns across `main.js`, `taskService.js`, `ui.js`, and `quoteService.js`.
- Never insert user-supplied text with `innerHTML`; use `.textContent` to prevent XSS.
- Preserve semantic HTML and ARIA accessibility attributes.

## Pull Request Guidelines

1. Ensure your changes work in a local static server without console errors.
2. Update `README.md` if you add new features or change project structure.
3. Complete the Pull Request template checklist before submitting.
