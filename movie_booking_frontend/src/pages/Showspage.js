// src/pages/ShowsPage.js
import React, { useEffect, useState } from "react";
import api from "../api";
import { useParams } from "react-router-dom";

const ShowsPage = () => {
  const { movieId } = useParams();
  const [shows, setShows] = useState([]);
  const [seatNumber, setSeatNumber] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get(`/movies/${movieId}/shows/`).then((res) => setShows(res.data));
  }, [movieId]);

  const handleBook = async (showId) => {
    setMessage("");
    try {
      await api.post(`/shows/${showId}/book/`, {
        seat_number: Number(seatNumber),
      });
      setMessage("Seat booked successfully");
    } catch (err) {
      setMessage(
        err.response?.data?.detail || "Booking failed (login required?)"
      );
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Shows</h2>
      {message && <p>{message}</p>}
      {shows.length === 0 && <p>No shows for this movie.</p>}
      <div style={{ marginBottom: "1rem" }}>
        <label>Seat number: </label>
        <input
          value={seatNumber}
          onChange={(e) => setSeatNumber(e.target.value)}
          type="number"
          min="1"
        />
      </div>
      <ul>
        {shows.map((show) => (
          <li key={show.id}>
            <p>
              Screen: {show.screen_name} | Time: {new Date(
                show.date_time
              ).toLocaleString()} | Total seats: {show.total_seats}
            </p>
            <button onClick={() => handleBook(show.id)}>Book this show</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ShowsPage;
