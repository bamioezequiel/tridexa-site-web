import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// IMPORTANTE 👇
import "./styles/globals.css";
import "./styles/theme.css";

import { CartProvider } from "./context/CartContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <CartProvider>
    <App />
  </CartProvider>
);