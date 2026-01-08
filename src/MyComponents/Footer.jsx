import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <h2>MB CARPETS</h2>
          <p>
            Premium carpets crafted with quality, elegance, and trust.
            Serving comfort for modern spaces.
          </p>
        </div>

       

        {/* Contact */}
        <div className="footer-contact">
          <h5>Contact</h5>
          <p>📍 Kolkata, India</p>
          <p>📞 +91 98304 85074</p>
          <p>✉ somachandra44@gmail.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} MB Carpets. All rights reserved.
      </div>
    </footer>
  );
}
