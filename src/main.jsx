import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App lang={document.documentElement.lang === "en" ? "en" : "nl"} />
  </React.StrictMode>
);