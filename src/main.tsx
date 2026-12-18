
import React from "react";
import ReactDOM from "react-dom/client";
import { MotionConfig } from "motion/react";
import App from "./App";
import MotionProvider from "./components/MotionProvider";
import "lenis/dist/lenis.css";
import "./styles/main.scss";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <MotionConfig
    reducedMotion="user"
    transition={{ type: "spring", stiffness: 360, damping: 28 }}
  >
    <React.StrictMode>
      <MotionProvider>
        <App />
      </MotionProvider>
    </React.StrictMode>
  </MotionConfig>
);
