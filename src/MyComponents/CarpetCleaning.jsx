import React, { useState } from "react";
import "./CarpetCleaning.css";

const CarpetCleaning = () => {
  const [area, setArea] = useState(500);
  const [service, setService] = useState("shampoo");

  // Pricing logic based on area
  const getPricePerSqft = (area) => {
    if (area > 100000) return 5;
    if (area > 10000) return 10;
    if (area > 1000) return 20;
    return 25;
  };

  const pricePerSqft = getPricePerSqft(area);
  const totalCost = area * pricePerSqft;

  return (
    <section className="cleaning-section">
      <div className="cleaning-card">
        <h2>Carpet Cleaning Service</h2>
        <p className="subtitle">
          Shampoo & vacuum cleaning with volume-based pricing
        </p>

        {/* Service Selection */}
        <div className="service-toggle">
        

          <button
            className={service === "shampoo-vacuum" ? "active" : ""}
            onClick={() => setService("shampoo-vacuum")}
          >
            Shampoo + Vacuum
          </button>
        </div>

        {/* Carpet Area Input */}
        <div className="area-control">
          <label htmlFor="area">Carpet Area (sq.ft)</label>
          <input
            id="area"
            type="number"
            min="0"
            step="50"
            className="area-input"
            value={area}
            onChange={(e) =>
              setArea(Math.max(0, Number(e.target.value)))
            }
          />
        </div>

        {/* Pricing Output */}
        <div className="price-box">
          <p>₹ {pricePerSqft} / sq.ft</p>
          <h3>₹ {totalCost.toLocaleString()}</h3>
          <span>Total Cleaning Cost</span>
        </div>
      </div>
    </section>
  );
};

export default CarpetCleaning;
