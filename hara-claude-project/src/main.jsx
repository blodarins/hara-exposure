import React from "react";
import { createRoot } from "react-dom/client";
import HARALanding from "./HARALanding.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HARALanding />
  </React.StrictMode>
);
