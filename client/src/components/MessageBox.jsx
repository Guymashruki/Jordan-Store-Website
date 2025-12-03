import React, { useState } from "react";
import "./MessageBox.css";

export default function MessageBox({ variant = "info", children }) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className={`message-box ${variant}`}>
      <span className="close-btn" onClick={() => setVisible(false)}>&times;</span>
      {children}
    </div>
  );
}
