// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Mainpage from "./Pages/Mainpage";
import ProductDetails from "./Pages/ProductDetailsmain"; 
import Home from './Pages/Home';
import Cart from './Pages/Maincart';
import CategoryPageMain from './Pages/CategoryPageMain';
import { CartProvider } from "./context/context"; 
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Mainpage />} />
          <Route path="/product/:id" element={<ProductDetails />} /> 
          <Route path="/category/:id" element={<CategoryPageMain />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </Router>
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </CartProvider>
  );
}

export default App;
