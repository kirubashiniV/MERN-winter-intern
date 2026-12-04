import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import AuthDemo from "./AuthDemo.jsx";
import "./App.css";

const Page = window.location.pathname === "/auth-demo" ? AuthDemo : App;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Page />
  </React.StrictMode>
);