// src/pages/MyBookingsPage.js
import React, { useEffect, useState } from "react";
import api from "../api";

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  const loadBookings = async () => {
    try {
      const res = await api.get("/my-bookings/");
      setBookings(res.data);
    } catch (err) {
      setMessage("Failed to load bookings");
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (id) => {
    setMessage("");
    try {
      await api.post(`/bookings/${id}/cancel/`);
      setMessage("Booking cancelled");
      loadBookings();
    } catch (err) {
      setMessage(
        err.response?.data?.detail || "Could not cancel booking"
      );
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>My Bookings</h2>
      {message && <p>{message}</p>}
      {bookings.length === 0 && <p>No bookings found.</p>}
      <ul>
        {bookings.map((b) => (
          <li key={b.id}>
            <p>
              Seat {b.seat_number} | Status: {b.status} | Show:{" "}
              {b.show.movie.title} - {b.show.screen_name} -{" "}
              {new Date(b.show.date_time).toLocaleString()}
            </p>
            {b.status === "booked" && (
              <button onClick={() => handleCancel(b.id)}>Cancel</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyBookingsPage;
