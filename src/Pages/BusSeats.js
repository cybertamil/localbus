import { useEffect, useState } from "react";
import API from "../api";
import "./BusSeats.css";

const routes = [
  { from: "Chennai", to: "Madurai", price: 500 },
  { from: "Chennai", to: "Trichy", price: 400 },
  { from: "Madurai", to: "Trichy", price: 300 }
];

function BusSeats() {
  const [bus, setBus] = useState(null);
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  
const [from, setFrom] = useState("");
const [to, setTo] = useState("");
const [price, setPrice] = useState(0);
 const fetchBus = async () => {
  try {
    const res = await API.get("/api/bus");

    setBus(res.data.buses[0]);   
    setSeats(res.data.seats);

  } catch (err) {
    console.log(err);
  }
};

  useEffect(() => {
    fetchBus();
  }, []);
useEffect(() => {
  const selectedRoute = routes.find(
    (r) => r.from === from && r.to === to
  );

  if (selectedRoute) {
    setPrice(selectedRoute.price);
  } else {
    setPrice(0);
  }
}, [from, to]);
  const toggleSeat = (seat) => {
    if (seat.is_booked) return;

    if (selectedSeats.includes(seat.id)) {
      setSelectedSeats(selectedSeats.filter((id) => id !== seat.id));
    } else {
      setSelectedSeats([...selectedSeats, seat.id]);
    }
  };

  const handleBooking = async () => {
   if (!name || !phone || !from || !to) {
  alert("❌ Please fill all fields");
  return;
}
if (from === to) {
  alert("❌ From and To cannot be same");
  return;
}
    try {
      await API.post("/api/book", {
        name,
        phone,
        seats: selectedSeats,
        from,
to,
total_amount: selectedSeats.length * price
      });

      alert("✅ Booking successful");

      // reset everything
      setSelectedSeats([]);
      setName("");
      setPhone("");
setFrom("");
setTo("");
setPrice(0);
      fetchBus(); // refresh seats
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div className="page">
      <div className="container">
        <h2 className="title">🚌 {bus?.name || "Loading..."}</h2>
<div className="form">
  <select
    className="input"
    value={from}
    onChange={(e) => setFrom(e.target.value)}
  >
    <option value="">Select From</option>
    {[...new Set(routes.map(r => r.from))].map((city, i) => (
      <option key={i} value={city}>{city}</option>
    ))}
  </select>

  <select
    className="input"
    value={to}
    onChange={(e) => setTo(e.target.value)}
  >
    <option value="">Select To</option>
    {routes
      .filter(r => r.from === from)
      .map((r, i) => (
        <option key={i} value={r.to}>{r.to}</option>
      ))}
  </select>
</div>
        {/* Seats */}
        <div className="seatGrid">
          {seats.map((seat) => {
            let seatClass = "seat available";

            if (seat.is_booked) seatClass = "seat booked";
            else if (selectedSeats.includes(seat.id))
              seatClass = "seat selected";

            return (
              <div
                key={seat.id}
                className={seatClass}
                onClick={() => toggleSeat(seat)}
              >
                {seat.seat_number}
              </div>
            );
          })}
        </div>
<h4>
  Route: {from && to ? `${from} → ${to}` : "Not selected"}
</h4>
        {/* Selected */}
        <h4 className="selectedText">
  Selected Seats: {
    seats
      .filter(seat => selectedSeats.includes(seat.id))
      .map(seat => seat.seat_number)
      .join(", ") || "None"
  }
</h4>



        {/* Form */}
        <div className="form">
          <input
            className="input"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="input"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
<h4 className="selectedText">
  Total Amount: ₹{selectedSeats.length * price}
</h4>
          <button
            className="button"
            onClick={handleBooking}
disabled={selectedSeats.length === 0 || !from || !to}
          >
            
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default BusSeats;