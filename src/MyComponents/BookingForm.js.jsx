import React from "react";
import "./BookingForm.css";

const BookingForm = () => {
  return (
    <section className="booking-section">
      <div className="booking-card">
        <h2>Appointment Request</h2>
        <p className="subtitle">
         “Describe your space and any special requirements.”
        </p>

        <form>
          <div className="input-group">
            <input type="text" required />
            <label>Full Name</label>
          </div>

          <div className="input-group">
            <input type="email" required />
            <label>Email Address</label>
          </div>

          <div className="input-group">
            <input type="tel" required />
            <label>Phone Number</label>
          </div>

         

          <div className="input-group">
            <textarea rows="4" required></textarea>
            <label>Additional Requirements</label>
          </div>

          <button type="submit" className="luxury-btn">
            Book Appointment
          </button>
        </form>
      </div>
    </section>
  );
};

export default BookingForm;
