import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, FormControl } from "react-bootstrap";
import { CartContext } from "../Context/CartContext";
import { REMOVE_FROM_CART, ADD_TO_CART } from "../Reducers/Actions";
import "./CartPopUp.css";

const CartPopUp = ({ onClose }) => {
  const { state, dispatch } = useContext(CartContext);
  const { cartItems } = state.cart;
  const navigate = useNavigate();

  const updateQuantity = (item, qty) => {
    const q = Number(qty);
    if (q > 0) {
      dispatch({ type: ADD_TO_CART, payload: { ...item, q } });
    }
  };

  const removeItem = (item) => {
    dispatch({ type: REMOVE_FROM_CART, payload: item });
  };

  const total = cartItems
    .reduce((acc, item) => acc + item.price * (item.q || 1), 0)
    .toFixed(2);

  return (
    <div className="cart-popup">
      <div className="cart-popup-header">
        <h5>Cart</h5>
        <button className="close-btn" onClick={onClose}>
          ×
        </button>
      </div>
      <div className="cart-popup-body">
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cartItems.map((item) => (
            <div key={item._id} className="cart-popup-item">
              <img src={item.image} alt={item.title || item.name} />
              <div className="item-details">
                <Link to={`/product/${item.token || item._id}`}>
                  {item.title || item.name}
                </Link>
                <div>
                  ${item.price} ×{" "}
                  <FormControl
                    type="number"
                    value={item.q}
                    onChange={(e) => updateQuantity(item, e.target.value)}
                    className="qty-input"
                  />
                  = ${(item.price * item.q).toFixed(2)}
                </div>
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={() => removeItem(item)}
              >
                Remove
              </Button>
            </div>
          ))
        )}
      </div>
      <div className="cart-popup-footer">
        <strong>Total: ${total}</strong>
        <Button
          className="btn btn-primary w-100 mt-2"
          disabled={cartItems.length === 0}
          onClick={() => {
            onClose();
            setTimeout(() => navigate("/cart"), 100); // זמן לסגירת הפופאפ לפני ניווט
          }}
        >
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
};

export default CartPopUp;
