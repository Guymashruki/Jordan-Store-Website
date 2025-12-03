import React from "react";
import "./CartDescription.css";

export default function CartDescription({ items, shipping = 0, taxRate = 0.1 }) {
  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const tax = subtotal * taxRate;
  const total = subtotal + shipping + tax;

  return (
    <div className="cart-description">
      <h2>Order Summary</h2>
      <ul>
        <li>
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </li>
        <li>
          <span>Shipping:</span>
          <span>${shipping.toFixed(2)}</span>
        </li>
        <li>
          <span>Tax:</span>
          <span>${tax.toFixed(2)}</span>
        </li>
        <li className="total">
          <strong>Total:</strong>
          <strong>${total.toFixed(2)}</strong>
        </li>
      </ul>
    </div>
  );
}
