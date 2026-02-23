import { GoogleOAuthProvider } from "@react-oauth/google";
import 'bootstrap/dist/css/bootstrap.css';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import App from "./App";
import store from "./store";
import "./styles/global.scss";
import "./styles/rsuite.css";

const root = ReactDOM.createRoot(document.getElementById("root"));


root.render(
  <GoogleOAuthProvider clientId="386932037035-k8v833noqjk7m4********.apps.googleusercontent.com">
    <Provider store={store}>
      <BrowserRouter>
        <App />
        <ToastContainer />
      </BrowserRouter>
    </Provider>
  </GoogleOAuthProvider>
);
