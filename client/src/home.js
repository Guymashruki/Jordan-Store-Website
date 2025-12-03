import axios from "axios";
import { useEffect, useState } from "react";

const NavBar = () => {
    return (
        <div style={{ textAlign: "center", padding: "15px", backgroundColor: "#f8f8f8" }}>
            <img src="https://i.ebayimg.com/images/g/0pAAAOSwevZaldKZ/s-l960.webp" alt="Store Logo" width="100" />
            <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>Jordan Store</h1>
        </div>
    );
};

const StoreHeader = () => {
    return (
        <div style={{ textAlign: "center", padding: "20px" }}>
            <p style={{ fontSize: "18px", maxWidth: "600px", margin: "auto" }}>
                Welcome to Jordan Store! Here, you'll find the most iconic Jordan sneakers—perfectly blending style, performance, and comfort. Get the pair that suits you best and take your look to the next level!
            </p>
        </div>
    );
};

const ProductsGrid = ({ products, cart, addToCart, removeFromCart }) => {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "15px", padding: "20px" }}>
            {products.map((product) => {
                const cartItem = cart.find((item) => item._id === product._id);
                return (
                    <div key={product._id} style={{ border: "1px solid #ddd", padding: "15px", textAlign: "center" }}>
                        <img src={product.image} alt={product.name} width="150" />
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                        <strong>{product.price}₪</strong>
                        <br />
                        <button onClick={() => addToCart(product)}>🛒 הוסף לעגלה</button>
                        <button onClick={() => removeFromCart(product)} disabled={!cartItem}>❌ הסר מהעגלה</button>
                        {cartItem && <p>🔢 כמות בעגלה: {cartItem.quantity}</p>}
                    </div>
                );
            })}
        </div>
    );
};

const Home = () => {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            const response = await axios.get("http://localhost:3000/api/products");
            setProducts(response.data.products);
        };
        fetchProducts();
    }, []);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item._id === product._id);
            if (existingItem) {
                return prevCart.map((item) =>
                    item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                return [...prevCart, { ...product, quantity: 1 }];
            }
        });
    };

    const removeFromCart = (product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item._id === product._id);
            if (existingItem.quantity > 1) {
                return prevCart.map((item) =>
                    item._id === product._id ? { ...item, quantity: item.quantity - 1 } : item
                );
            } else {
                return prevCart.filter((item) => item._id !== product._id);
            }
        });
    };

    return (
        <div>
            <NavBar />
            <StoreHeader />
            <ProductsGrid products={products} cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />

            <h2 style={{ textAlign: "center" }}>🛒 עגלת הקניות ({cart.length} פריטים)</h2>
            <ul style={{ textAlign: "center" }}>
                {cart.map((item, index) => (
                    <li key={index}>{item.name} - {item.price}₪ (כמות: {item.quantity})</li>
                ))}
            </ul>
        </div>
    );
};

export default Home;
