import React, { useState } from "react";
import "./Studentadd.css";
import { UserPageItems } from "../components/Studentadd";

const UserPage = ({ onLogout }) => {
  // Receive onLogout function as a prop
  const [bookings, setBookings] = useState(UserPageItems);

  const handleCancelBooking = (index) => {
    const updatedBookings = [...bookings];
    updatedBookings.splice(index, 1);
    setBookings(updatedBookings);
  };

  const handleLogout = () => {
    // Call the onLogout function to handle logout
    if (onLogout) {
      onLogout();
    }
    // Perform any other logout actions if needed
  };

  return (
    <div className="u-page">
      <h1 className="page-title">User Profile</h1>
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>{" "}
      {/* Proper className for logout button */}
      <h3 className="section-title">My Bookings</h3>
      <table className="booking-table">
        <thead>
          <tr>
            <th>No</th>
            <th>Hotel</th>
            <th>Check-in Date</th>
            <th>Check-out Date</th>
            <th>Room Type</th>
            <th>Contact</th>
            <th>Cancel Booking</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((item, index) => (
            <tr key={index}>
              <td>{item.hNo}</td>
              <td>{item.hName}</td>
              <td>{item.hBokDate}</td>
              <td>{item.hResDate}</td>
              <td>{item.hRoomType}</td>
              <td>{item.hCon}</td>
              <td>
                <button
                  className="cancel-btn"
                  onClick={() => handleCancelBooking(index)}
                >
                  Cancel
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserPage;
