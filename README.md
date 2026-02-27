# Lab 07 — Code Splitting with Suspense (React + TypeScript)

## Project
Vite + React + TypeScript + React Router DOM

---

## Part 1 (Lab 7.1) — Lazy Loading Components

### What is code splitting?
Code splitting is a technique that breaks the application bundle into smaller chunks.  
Instead of downloading everything at once, the app loads only what is needed.

### Why use React.lazy()?
`React.lazy()` allows loading components dynamically using `import()`.  
This improves initial load performance because heavy pages are loaded only when the user navigates to them.

### What does Suspense do?
`<Suspense />` shows fallback UI while a lazy component is being loaded.
Example fallback: loading text or spinner.

### Implementation in this lab
- Home page loads immediately (normal import)
- Dashboard, Settings, Profile pages are lazy-loaded using `React.lazy()`
- Navigation is done using `react-router-dom` Links
- Fallback UI is shown during page loading

---

## Part 2 (Lab 7.2) — Error Handling with Error Boundaries

### What is an Error Boundary?
An Error Boundary is a React class component that catches JavaScript errors in its child component tree
and displays a fallback UI instead of crashing the entire app.

### When to use it?
- To prevent the whole app from crashing
- To show a user-friendly error message
- To support retry/reload behavior

### Notes / Limitations
Error Boundaries do NOT catch:
- errors inside event handlers
- async errors (promises, setTimeout)
- server-side rendering errors

### Implementation in this lab
- Created `ErrorBoundary` class component with `getDerivedStateFromError`
- Added `componentDidCatch` logging
- Wrapped `Suspense` with `ErrorBoundary`
- Added retry button (reset error state)

---

## How to run
```bash
npm install
npm run dev