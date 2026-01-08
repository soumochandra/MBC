import React from "react";
import "./Crptcard.css";

const carpets = [
  {
    name: "Persian Carpet",
    price: "₹12,000 / sq.ft",
    desc: "Hand-woven luxury carpet with intricate traditional patterns and premium wool."
  },
  {
    name: "Modern Carpet",
    price: "₹6,500 / sq.ft",
    desc: "Minimal modern designs suitable for contemporary interiors."
  },
  {
    name: "Silk Carpet",
    price: "₹18,000 / sq.ft",
    desc: "Ultra-premium silk carpet with royal finish and shine."
  },
  {
    name: "Woolen Carpet",
    price: "₹8,000 / sq.ft",
    desc: "Durable and warm carpet ideal for homes and offices."
  }
];

export default function CarpetCards() {
  return (
    <section className="carpet-bg-section" id="about">
    <section className="carpet-bg-section">
      <h2 className="section-title">Our Premium Carpets</h2>

      <div className="card-grid">
        {carpets.map((c, i) => (
          <div className="carpet-card" key={i}>
            <h3>{c.name}</h3>
            <p className="price">{c.price}</p>
            <p className="desc">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
    </section>
  );
}

