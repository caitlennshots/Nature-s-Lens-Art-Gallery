import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { LoadingProvider } from "./context/LoadingContext.jsx";
import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <LoadingProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </LoadingProvider>
);