import React, { useState } from 'react';
import ProductCard from '../components/ProductDescription';

const SearchPage = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:3000/api/products?search=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error('Error searching products:', err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="search-page">
      <h1>Search Products</h1>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Enter product name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Searching...</p>}

      <div className="search-results">
        {results.length > 0 ? (
          results.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          !loading && <p>No products found.</p>
        )}
      </div>
    </main>
  );
};

export default SearchPage;
