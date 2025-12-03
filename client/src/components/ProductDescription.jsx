import React from "react";
import { Link } from "react-router-dom";
import Rating from "./Rating";
import "./ProductDescription.css";

export default function ProductDescription({ product, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="product-description">
      <div className="description-left">
        <img
          src={product.image}
          alt={product.name}
          className="description-image"
        />
      </div>

      <div className="description-right">
        <h2 className="description-name">{product.name}</h2>

        <Rating value={product.rating} text={`${product.numReviews} reviews`} />

        <p className="description-price">${product.price.toFixed(2)}</p>

        <p className="description-text">{product.description}</p>

        <button
          onClick={onAddToCart}
          className="description-cart-btn"
          disabled={product.countInStock === 0}
        >
          {product.countInStock > 0 ? "Add to Cart" : "Out Of Stock"}
        </button>

        <Link to="/products" className="back-to-shop-btn">
          ← Back to Shop
        </Link>
      </div>
    </div>
  );
}
