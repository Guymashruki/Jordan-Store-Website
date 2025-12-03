import React from "react";
import "./Total.css";

export default function Total({ amount, note }) {
  return (
    <div className="total-box">
      <div className="total-amount">
        <span>Total:</span>
        <span>${amount.toFixed(2)}</span>
      </div>
      {note && <p className="total-note">{note}</p>}
    </div>
  );
}
