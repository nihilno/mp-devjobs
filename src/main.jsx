import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./contexts/themeContext";
import "./globals.css";
import App from "./App.jsx";
import { JobProvider } from "./contexts/jobsContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <JobProvider>
        <App />
      </JobProvider>
    </ThemeProvider>
  </StrictMode>,
);
