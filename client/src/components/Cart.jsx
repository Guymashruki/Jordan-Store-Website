import React from "react";
import "./Cart.css";

const Cart = ({ product, onRemove, onIncrease, onDecrease }) => {
  return (
    <div className="cart-item">
      <h4>{product.name}</h4>
      <p>Price: ${product.price.toFixed(2)}</p>
      <p>Quantity: {product.q}</p>
      <div className="quantity-controls">
        <button onClick={() => onIncrease(product._id)}>+</button>
        <button onClick={() => onDecrease(product._id)} disabled={product.q <= 1}>-</button>
      </div>
      <button className="remove-btn" onClick={() => onRemove(product._id)}>
        Remove
      </button>
    </div>
  );
};

export default Cart;
