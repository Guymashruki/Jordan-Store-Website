import React, { useEffect, useState, useContext } from 'react';
import ProductDescription from '../components/ProductDescription';
import { CartContext } from '../Context/CartContext';
import { ADD_TO_CART } from '../Reducers/Actions';
import { useLocation } from 'react-router-dom'; // 🔥 ייבוא חדש

const ProductPage = ({ openCartPopUp }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { dispatch, state } = useContext(CartContext);
  const location = useLocation(); // 🔥 השגת נתיב נוכחי

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then((res) => res.json())
      .then((data) => {
        const productsWithStock = data.products.map(product => ({
          ...product,
          countInStock: 100,
        }));
        setProducts(productsWithStock);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error loading products:', error);
        setLoading(false);
      });
  }, []);

  const onAddToCart = (product) => {
    const existItem = state.cart.cartItems.find((item) => item._id === product._id);
    const q = existItem ? existItem.q + 1 : 1;

    dispatch({
      type: ADD_TO_CART,
      payload: { ...product, q },
    });

    // ❗ אל תפתח את הפופאפ אם כבר בעמוד /cart
    if (location.pathname !== "/cart") {
      openCartPopUp();
    }
  };

  if (loading) return <p>Loading products...</p>;

  return (
    <main className="product-page">
      <h1>Our Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <ProductDescription
            key={product._id}
            product={product}
            onAddToCart={() => onAddToCart(product)}
          />
        ))}
      </div>
    </main>
  );
};

export default ProductPage;
