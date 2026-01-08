import React, { useState } from "react";
import "./SofaCleaning.css";

const SofaCleaning = () => {
  const [seaters, setSeaters] = useState(3);
  const [type, setType] = useState("fabric");

  const pricePerSeater = type === "fabric" ? 300 : 400;
  const totalCost = seaters * pricePerSeater;

  return (
    <section className="sofa-section">
      <div className="sofa-card">
        <h2>Sofa Cleaning Service</h2>
        <p className="subtitle">
          Deep cleaning with premium shine finish
        </p>

        {/* Sofa Type */}
        <div className="sofa-toggle">
          <button
            className={type === "fabric" ? "active" : ""}
            onClick={() => setType("fabric")}
          >
            Fabric Sofa
          </button>

          <button
            className={type === "leather" ? "active" : ""}
            onClick={() => setType("leather")}
          >
            Leather Sofa
          </button>
        </div>

        {/* Seater Input */}
        <div className="seater-control">
          <label htmlFor="seaters">Number of Seaters</label>
          <input
            id="seaters"
            type="number"
            min="0"
            className="seater-input"
            value={seaters}
            onChange={(e) =>
              setSeaters(Math.max(0, Number(e.target.value)))
            }
          />
        </div>

        {/* Price */}
        <div className="price-box shine">
          <p>₹ {pricePerSeater} / seater</p>
          <h3>₹ {totalCost.toLocaleString()}</h3>
          <span>Total Sofa Cleaning Cost</span>
        </div>
      </div>
    </section>
  );
};

export default SofaCleaning;
