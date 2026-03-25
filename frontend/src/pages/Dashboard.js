import React, { useState, useEffect } from 'react';
import { getRooms, getBookings } from '../api';
import BookingForm from '../components/BookingForm';
import BookingList from '../components/BookingList';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRooms = async () => {
    try {
      const res = await getRooms();
      setRooms(res.data);
    } catch {
      toast.error('Failed to load rooms');
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await getBookings();
      setBookings(res.data);
    } catch {
      toast.error('Failed to load bookings');
    }
  };

  useEffect(() => {
    Promise.all([fetchRooms(), fetchBookings()]).finally(() =>
      setLoading(false)
    );
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <div className="page-header">
          <div>
            <h1>Meeting Room Booking</h1>
            <p>Reserve rooms, manage your schedule</p>
          </div>
          <div className="room-chips">
            {rooms.map((r) => (
              <span key={r._id} className="room-chip">
                {r.name} · {r.capacity} seats
              </span>
            ))}
          </div>
        </div>

        <BookingForm rooms={rooms} onBookingCreated={fetchBookings} />
        <BookingList
          bookings={bookings}
          rooms={rooms}
          onDelete={fetchBookings}
          user={user}
        />
      </main>
    </div>
  );
}
