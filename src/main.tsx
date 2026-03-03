import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./i18n";
import { captureReferrer } from "./lib/referrer";

// Capture referrer on first visit before any navigation
captureReferrer();

createRoot(document.getElementById("root")!).render(<App />);
