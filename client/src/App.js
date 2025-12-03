import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import CartPage from "./pages/CartPage";
import ShippingAddressPage from "./pages/ShippingAddressPage";
import PaymentPage from "./pages/PaymentPage";
import PlaceOrderPage from "./pages/PlaceOrderPage";
import SearchPage from "./pages/SearchPage";
import ProductPage from "./pages/ProductPage";

import CartPopUp from "./components/CartPopUp";

function App() {
  const [showCartPopUp, setShowCartPopUp] = useState(false);

  const openCartPopUp = () => {
    if (!showCartPopUp) {
      setShowCartPopUp(true);
    }
  };

  const closeCartPopUp = () => {
    setShowCartPopUp(false);
  };

  return (
    <BrowserRouter>
      {/* מעבירים את הפונקציה ל־NavBar */}
      <NavBar openCartPopUp={openCartPopUp} />
      <div className="App">
        <main>
          <Routes>
            <Route path="/" element={<HomePage openCartPopUp={openCartPopUp} />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/product/:token" element={<ProductPage openCartPopUp={openCartPopUp} />} />
            <Route path="/shipping" element={<ShippingAddressPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/placeorder" element={<PlaceOrderPage />} />
            <Route path="/search" element={<SearchPage />} />
          </Routes>
        </main>
        <Footer />
        {showCartPopUp && <CartPopUp onClose={closeCartPopUp} />}
      </div>
    </BrowserRouter>
  );
}

export default App;
