import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";

const PlaceOrderPage = () => {
  const { state, dispatch } = useContext(CartContext);
  const navigate = useNavigate();

  const [localShippingAddress, setLocalShippingAddress] = useState(null);

  const {
    cart: { cartItems, shippingAddress, paymentMethod, shippingMethod, userInfo },
  } = state;

  // טעינת כתובת מ-localStorage אם לא קיימת ב-Context או חסרים שדות
  useEffect(() => {
    if (
      !shippingAddress ||
      !shippingAddress.postalCode ||
      !shippingAddress.fullName ||
      !shippingAddress.address
    ) {
      const savedAddress = localStorage.getItem("shippingAddress");
      if (savedAddress) {
        setLocalShippingAddress(JSON.parse(savedAddress));
      }
    }
  }, [shippingAddress]);

  // בחר כתובת משולבת בין Context ל-localStorage
  const shippingAddr =
    shippingAddress && shippingAddress.postalCode
      ? shippingAddress
      : localShippingAddress;

  if (!shippingAddr) {
    return <div>אנא מלא את פרטי המשלוח קודם לכן.</div>;
  }

  const itemsTotal = cartItems.reduce(
    (acc, item) => acc + item.price * (item.q || 1),
    0
  );

  const shippingCosts = {
    home_free: 0,
    store_pickup: 0,
    express: 100,
  };

  const shippingLabels = {
    home_free: "משלוח עד הבית תוך 21 ימים (ללא עלות)",
    store_pickup: "איסוף מסניף קרוב תוך 14 ימים (ללא עלות)",
    express: "משלוח מהיר עד הבית תוך 7 ימים (100₪)",
  };

  const shippingCost = shippingCosts[shippingMethod] || 0;
  const totalPrice = itemsTotal + shippingCost;

  const handlePlaceOrder = async () => {
    if (
      !shippingAddr.email ||
      !shippingAddr.phone ||
      !paymentMethod ||
      !shippingAddr.postalCode ||
      !shippingAddr.fullName ||
      !shippingAddr.address ||
      !shippingAddr.city
    ) {
      alert("אנא מלא את כל פרטי המשלוח ואמצעי התשלום");
      return;
    }

    const order = {
      user: userInfo?._id || null,
      email: shippingAddr.email,
      phoneNumber: shippingAddr.phone,
      products: cartItems.map((item) => ({
        product: item._id,
        quantity: item.q || 1,
      })),
      shippingAddress: {
        fullName: shippingAddr.fullName,
        street: shippingAddr.address,
        city: shippingAddr.city,
        postalCode: shippingAddr.postalCode,
      },
      shippingMethod,
      paymentMethod,
      totalPrice,
    };

    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });

      const data = await res.json();

      if (res.ok) {
        dispatch({ type: "CLEAR_CART" });
        alert(`ההזמנה בוצעה בהצלחה! מספר ההזמנה שלך הוא: ${data.order._id}`);
        navigate("/");
      } else {
        throw new Error(data.message || "Order failed");
      }
    } catch (err) {
      console.error("Error placing order:", err);
      alert("אירעה שגיאה בעת ביצוע ההזמנה. אנא נסה שוב.");
    }
  };

  return (
    <main className="place-order-page">
      <h1>Review & Confirm Your Order</h1>

      <section className="review-section">
        <div className="review-block">
          <h2>Shipping Information</h2>
          <p><strong>Full Name:</strong> {shippingAddr.fullName}</p>
          <p><strong>Address:</strong> {shippingAddr.address}, {shippingAddr.city}</p>
          <p><strong>Email:</strong> {shippingAddr.email}</p>
          <p><strong>Phone:</strong> {shippingAddr.phone}</p>
          <p><strong>Shipping Method:</strong> {shippingLabels[shippingMethod]}</p>
        </div>

        <div className="review-block">
          <h2>Payment Method</h2>
          <p>{paymentMethod}</p>
        </div>
      </section>

      <section className="order-summary">
        <h2>Order Items</h2>
        {cartItems.map((item) => (
          <div key={item._id} className="order-item">
            <p>
              {item.name} - ₪{item.price.toFixed(2)} × {item.q || 1}
            </p>
          </div>
        ))}
        <div className="order-total">
          <p>Items Total: ₪{itemsTotal.toFixed(2)}</p>
          <p>Shipping: ₪{shippingCost.toFixed(2)}</p>
          <h3>Total: ₪{totalPrice.toFixed(2)}</h3>
        </div>
      </section>

      <button onClick={handlePlaceOrder} className="place-order-button">
        Place Order
      </button>
    </main>
  );
};

export default PlaceOrderPage;
