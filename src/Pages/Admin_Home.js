import { useEffect, useState } from "react";
import API from "../api";
import "./Admin_Home.css"; // ✅ import CSS

function AdminHome() {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await API.get("/api/details");
      setBookings(res.data.bookings);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="container">
      <h2 className="title">📋 Booking Details</h2>

      {bookings.length === 0 ? (
        <p className="empty">No bookings found</p>
      ) : (
        <div className="grid">
          {bookings.map((b) => (
            <div key={b.booking_id} className="card">
              <div className="header">
                <h3 className="bookingId">🧾 #{b.booking_id}</h3>
                <span className="amount">₹{b.total_amount}</span>
              </div>

              <div className="section">
                <p><span className="label">👤 Name:</span> {b.customer_name}</p>
                <p><span className="label">📞 Phone:</span> {b.customer_phone}</p>
              </div>

              <div className="route">
                <div>
                  <span className="routeLabel">From</span>
                  <p>{b.from_place}</p>
                </div>
                <div className="arrow">➡️</div>
                <div>
                  <span className="routeLabel">To</span>
                  <p>{b.to_place}</p>
                </div>
              </div>

              <div className="footer">
                <span>💺 Seat No: {b.seats}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminHome;



