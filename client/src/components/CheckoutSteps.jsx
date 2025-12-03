import React from "react";
import { Link } from "react-router-dom";
import "./CheckoutSteps.css";

export default function CheckoutSteps({ step1, step2, step3, step4 }) {
  return (
    <div className="checkout-steps">
      <div className={step1 ? "active" : ""}>
        {step1 ? <Link to="/cart">Cart</Link> : <span>Cart</span>}
      </div>
      <div className={step2 ? "active" : ""}>
        {step2 ? <Link to="/shipping">Shipping</Link> : <span>Shipping</span>}
      </div>
      <div className={step3 ? "active" : ""}>
        {step3 ? <Link to="/payment">Payment</Link> : <span>Payment</span>}
      </div>
      <div className={step4 ? "active" : ""}>
        {step4 ? <Link to="/placeorder">Place Order</Link> : <span>Place Order</span>}
      </div>
    </div>
  );
}
