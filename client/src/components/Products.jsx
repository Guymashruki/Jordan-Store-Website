import React, { useEffect, useState } from "react";
import Product from "../components/Product";
import "./Products.css";

const sampleProducts = [
  {
    _id: "1",
    name: "Jordan Sneakers 1",
    image: "/images/shoe1.jpg",
    price: 129.99,
    rating: 4.5,
    numReviews: 12,
  },
  {
    _id: "2",
    name: "Jordan Air Zoom",
    image: "/images/shoe2.jpg",
    price: 149.99,
    rating: 4.8,
    numReviews: 28,
  },
  {
    _id: "3",
    name: "Jordan Retro Bag",
    image: "/images/bag1.jpg",
    price: 79.0,
    rating: 4.2,
    numReviews: 7,
  },
  {
    _id: "4",
    name: "Jordan Backpack X",
    image: "/images/bag2.jpg",
    price: 99.0,
    rating: 3.9,
    numReviews: 5,
  },
];

export default function ProductsPage() {
  const [products] = useState(sampleProducts);
  const [filteredProducts, setFilteredProducts] = useState(sampleProducts);

  const [searchTerm, setSearchTerm] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleFilter = () => {
    const filtered = products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesMin = minPrice === "" || p.price >= parseFloat(minPrice);
      const matchesMax = maxPrice === "" || p.price <= parseFloat(maxPrice);
      return matchesSearch && matchesMin && matchesMax;
    });
    setFilteredProducts(filtered);
  };

  return (
    <main className="products-page">
      <h2 className="products-title">Explore Our Collection</h2>

      <div className="products-filters">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <input
          type="number"
          placeholder="Min price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
        <button onClick={handleFilter}>Filter</button>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => <Product key={p._id} product={p} />)
        ) : (
          <p>No products match your filters.</p>
        )}
      </div>
    </main>
  );
}
