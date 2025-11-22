import React from "react";
import { Routes, Route } from "react-router-dom";
import {CartProvider} from "./Components/CartContext";

import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import ProductList from "./Components/ProductList";
import ProductPage from "./Components/ProductPage";
import Cart from "./Components/Cart";
import Checkout from "./Components/Checkout";
import "./App.css";

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />

      </Routes>
    </CartProvider>
  );
}
