import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.css";

console.log("[main] boot");

const rootEl = document.getElementById("root");
const root = ReactDOM.createRoot(rootEl);

// Step 1: mount a minimal banner without importing App or any providers
rootEl.style.outline = "3px solid #4f46e5";
root.render(
  <div style={{ padding: 24 }}>
    <h1 style={{ color: "#111" }}>Bootstrap OK ✅</h1>
    <p style={{ color: "#333" }}>Loading app...</p>
  </div>
);

// Step 2: dynamically import providers and App to catch the failing import
(async () => {
  try {
    console.log("[main] importing providers & App...");
    const [{ BrowserRouter }, { default: App }, { ThemeProvider }, { default: ErrorBoundary }] = await Promise.all([
      import("react-router-dom"),
      import("./App"),
      import("./context/ThemeContext"),
      import("./components/ErrorBoundary"),
    ]);

    root.render(
      <React.StrictMode>
        <BrowserRouter>
          <ThemeProvider>
            <ErrorBoundary>
              <App />
            </ErrorBoundary>
          </ThemeProvider>
        </BrowserRouter>
      </React.StrictMode>
    );
    console.log("[main] app mounted");
  } catch (e) {
    console.error("[main] dynamic import failed", e);
    root.render(
      <div style={{ padding: 24, background: "#fee2e2", border: "1px solid #fecaca", borderRadius: 8, color: "#991b1b" }}>
        <h2 style={{ marginTop: 0 }}>Failed to load app modules</h2>
        <pre style={{ whiteSpace: "pre-wrap" }}>{String(e)}</pre>
      </div>
    );
  }
})();