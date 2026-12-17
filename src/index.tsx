import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/store";
import App from "./app/App";
import reportWebVitals from "./reportWebVitals";
import AppProviders from "./app/AppProviders";
import { BrowserRouter as Router } from "react-router-dom";
import "./css/index.css";

const container = document.getElementById("root")!;
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <AppProviders>
        <Router basename={process.env.PUBLIC_URL}>
          <App />
        </Router>
      </AppProviders>
    </Provider>
  </React.StrictMode>,
);

reportWebVitals();
