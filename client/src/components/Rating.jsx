import React, { useState } from "react";
import "./Rating.css";

export default function Rating({
  value = 0,
  text = "",
  editable = false,
  onRate = () => {},
}) {
  const [hovered, setHovered] = useState(0);

  const handleClick = (star) => {
    if (editable) {
      onRate(star);
    }
  };

  return (
    <div className={`rating ${editable ? "rating-editable" : ""}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => handleClick(star)}
          onMouseEnter={() => editable && setHovered(star)}
          onMouseLeave={() => editable && setHovered(0)}
        >
          <i
            className={
              (hovered || value) >= star
                ? "fas fa-star"
                : (hovered || value) >= star - 0.5
                ? "fas fa-star-half-alt"
                : "far fa-star"
            }
          ></i>
        </span>
      ))}
      {text && <span className="rating-text">{text}</span>}
    </div>
  );
}
