import React from "react";
import { Link } from "react-router-dom";
import "./Product.css";

export default function Product({ product }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`}>
        <img
          className="product-image"
          src={product.image}
          alt={product.name}
        />
      </Link>

      <div className="product-info">
        <Link to={`/product/${product._id}`} className="product-name">
          <h3>{product.name}</h3>
        </Link>

        <p className="product-price">${product.price.toFixed(2)}</p>

        <div className="product-actions">
          <Link to={`/product/${product._id}`} className="product-btn">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
