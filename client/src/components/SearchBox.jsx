import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchBox.css";

export default function SearchBox() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/search?query=${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <form className="search-box" onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">
        <i className="fas fa-search" />
      </button>
    </form>
  );
}
