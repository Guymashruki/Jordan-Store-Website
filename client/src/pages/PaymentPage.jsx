import React, { useState, useEffect, useContext } from 'react';
import { CartContext } from '../Context/CartContext';
import { useNavigate } from 'react-router-dom';

const PaymentPage = () => {
  const { state } = useContext(CartContext);
  const cartItems = state.cart.cartItems || [];

  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    postalCode: '',  // הוסף שדה מיקוד
    email: '',
    phone: '',
    shippingMethod: 'home_free',
    cardNumber: '',
    expiration: '',
    cvv: '',
  });

  const navigate = useNavigate();

  const shippingCosts = {
    home_free: 0,
    store_pickup: 0,
    express: 100,
  };

  const itemsTotal = cartItems.reduce(
    (acc, item) => acc + item.price * (item.q || 1),
    0
  );

  const shippingCost = shippingCosts[formData.shippingMethod] || 0;
  const totalPrice = itemsTotal + shippingCost;

  // טעינת כתובת מה־localStorage בעת טעינת הקומפוננטה
  useEffect(() => {
    const savedAddress = localStorage.getItem("shippingAddress");
    if (savedAddress) {
      const parsedAddress = JSON.parse(savedAddress);
      setFormData((prev) => ({
        ...prev,
        ...parsedAddress,
      }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // שמירה ל-localStorage
    const shippingAddress = {
      fullName: formData.fullName,
      address: formData.address,
      city: formData.city,
      postalCode: formData.postalCode,  // שמור גם מיקוד
      email: formData.email,
      phone: formData.phone,
    };

    localStorage.setItem("shippingAddress", JSON.stringify(shippingAddress));
    localStorage.setItem("paymentMethod", "Credit Card");
    localStorage.setItem("shippingMethod", formData.shippingMethod);

    alert("Payment processed successfully!");
    navigate('/placeorder');
  };

  return (
    <main className="payment-page">
      <h1>Checkout</h1>

      <form onSubmit={handleSubmit} className="payment-form">
        <h2>Shipping Details</h2>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="address"
          placeholder="Street Address"
          value={formData.address}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="postalCode"
          placeholder="Postal Code"
          value={formData.postalCode}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <h3>Shipping Method</h3>
        <select
          name="shippingMethod"
          value={formData.shippingMethod}
          onChange={handleChange}
          required
        >
          <option value="home_free">
            משלוח עד הבית ללא עלות תוך 21 ימים
          </option>
          <option value="store_pickup">
            משלוח לסניף קרוב תוך 14 ימים
          </option>
          <option value="express">
            משלוח מהיר תוך 7 ימים (100₪)
          </option>
        </select>

        <h2>Payment Details</h2>
        <input
          type="text"
          name="cardNumber"
          placeholder="Card Number"
          value={formData.cardNumber}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="expiration"
          placeholder="MM/YY"
          value={formData.expiration}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="cvv"
          placeholder="CVV"
          value={formData.cvv}
          onChange={handleChange}
          required
        />

        <h2>Order Summary</h2>
        <p>Items Total: ₪{itemsTotal.toFixed(2)}</p>
        <p>Shipping Cost: ₪{shippingCost.toFixed(2)}</p>
        <h3>Total Price: ₪{totalPrice.toFixed(2)}</h3>

        <button type="submit">Place Order</button>
      </form>
    </main>
  );
};

export default PaymentPage;
