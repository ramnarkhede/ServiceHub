import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import store from "./app/store";
import AppInitializer from "./AppInitializer";
import "./index.css";
ReactDOM.createRoot(document.getElementById("root")).render(

  <React.StrictMode>

    <Provider store={store}>

      <BrowserRouter>

        <AppInitializer>

          <App />

        </AppInitializer>

      </BrowserRouter>

    </Provider>

  </React.StrictMode>

);