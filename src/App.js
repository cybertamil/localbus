import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import BusSeats from "./Pages/BusSeats";
import AdminLogin from "./Pages/Admin_Login";
import AdminHome from "./Pages/Admin_Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<BusSeats />} />
        <Route path="/admin" element={<AdminLogin/>} />
        <Route path="/adminhome" element={<AdminHome/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;