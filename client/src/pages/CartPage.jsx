import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../Context/CartContext";
import Cart from "../components/Cart";

const CartPage = () => {
  const { state, dispatch } = useContext(CartContext);
  const cartItems = state.cart.cartItems || [];
  const navigate = useNavigate();

  const removeFromCart = (id) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: { _id: id } });
  };

  const increaseQty = (id) => {
    const item = cartItems.find(i => i._id === id);
    dispatch({ type: "UPDATE_QTY", payload: { id, q: item.q + 1 } });
  };

  const decreaseQty = (id) => {
    const item = cartItems.find(i => i._id === id);
    if (item.q <= 1) return;
    dispatch({ type: "UPDATE_QTY", payload: { id, q: item.q - 1 } });
  };

  const handleCheckout = () => {
    navigate("/payment");
  };

  if (cartItems.length === 0) {
    return <h2>Your cart is currently empty.</h2>;
  }

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * (item.q || 1),
    0
  );

  return (
    <main className="cart-page">
      <h1>Your Shopping Cart</h1>
      <div className="cart-items">
        {cartItems.map((item) => (
          <Cart
            key={item._id}
            product={item}
            onRemove={removeFromCart}
            onIncrease={increaseQty}
            onDecrease={decreaseQty}
          />
        ))}
      </div>
      <div className="cart-summary">
        <h3>Total: ${total.toFixed(2)}</h3>
        <button className="checkout-button" onClick={handleCheckout}>
          Proceed to Checkout
        </button>
      </div>
    </main>
  );
};

export default CartPage;
