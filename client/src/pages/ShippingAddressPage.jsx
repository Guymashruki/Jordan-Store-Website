import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ShippingAddressPage() {
  const navigate = useNavigate();

  // form state
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    // save to localStorage (or send to context/store)
    const shippingAddress = { fullName, address, city, postalCode, country };
    localStorage.setItem("shippingAddress", JSON.stringify(shippingAddress));

    // navigate to next step (e.g. payment or place order)
    navigate("/payment");
  };

  return (
    <div className="shipping-address-container">
      <h1>Shipping Address</h1>
      <form className="shipping-form" onSubmit={submitHandler}>
        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="address">Address</label>
          <input
            id="address"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="city">City</label>
          <input
            id="city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="postalCode">Postal Code</label>
          <input
            id="postalCode"
            type="text"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="country">Country</label>
          <input
            id="country"
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn">
          Continue
        </button>
      </form>
    </div>
  );
}
