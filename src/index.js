import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // optional empty file; prevents missing import errors

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);