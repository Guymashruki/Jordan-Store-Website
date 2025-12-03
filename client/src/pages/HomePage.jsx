import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "../Context/CartContext";
import { ADD_TO_CART } from "../Reducers/Actions";
import "./HomePage.css";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { state, dispatch } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("/api/products");
        setProducts(data.products);
      } catch (err) {
        setError("❌ לא ניתן לטעון מוצרים כרגע.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCartHandler = (product) => {
    const existItem = state.cart.cartItems.find((x) => x._id === product._id);
    const q = existItem ? existItem.q + 1 : 1;
    dispatch({
      type: ADD_TO_CART,
      payload: { ...product, q },
    });
  };

  return (
    <div className="homepage-container">
      <h1 className="homepage-title">Welcome To Our Store 🛍️</h1>

      {loading ? (
        <p className="loading-message">טוען מוצרים...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product._id}>
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
              <h3>{product.name}</h3>
              <p>${product.price.toFixed(2)}</p>
              <button
                className="view-button"
                onClick={() => addToCartHandler(product)}
              >
                Add To Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;