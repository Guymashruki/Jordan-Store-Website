import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";
import { Badge } from "react-bootstrap";
import { CartContext } from "../Context/CartContext";

export default function NavBar({ openCartPopUp }) {
  const { state } = useContext(CartContext);
  const { cartItems } = state.cart;

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img
            src="https://i.ebayimg.com/thumbs/images/g/RqcAAOSwIzJalc-Q/s-l500.jpg"
            alt="Jordan Logo"
            className="logo-image"
          />
          <span className="logo-text">Jordan</span>
        </Link>

        <nav className="navbar-links">
          <Link to="/search">Search</Link>
          <Link
            to="#"
            className="nav-link position-relative"
            onClick={openCartPopUp} // פשוט קורא לפונקציה מ-App
          >
            <i className="fas fa-shopping-cart text-white"></i>
            {cartItems.length > 0 && (
              <Badge
                pill
                bg="danger"
                className="position-absolute top-0 start-100 translate-middle"
              >
                {cartItems.reduce((acc, item) => acc + (item.q || 1), 0)}
              </Badge>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
