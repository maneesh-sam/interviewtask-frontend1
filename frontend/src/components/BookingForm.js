import React, { useState } from 'react';
import { createBooking } from '../api';
import toast from 'react-hot-toast';

export default function BookingForm({ rooms, onBookingCreated }) {
  const [form, setForm] = useState({
    employeeName: '',
    room: '',
    date: '',
    startTime: '',
    endTime: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createBooking(form);
      toast.success('Booking created successfully!');
      setForm({
        employeeName: '',
        room: '',
        date: '',
        startTime: '',
        endTime: '',
      });
      onBookingCreated();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">📅 New Booking</h2>
      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-row">
          <div className="form-group">
            <label>Employee Name *</label>
            <input
              type="text"
              name="employeeName"
              placeholder="Enter employee name"
              value={form.employeeName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Meeting Room *</label>
            <select
              name="room"
              value={form.room}
              onChange={handleChange}
              required
            >
              <option value="">Select a room</option>
              {rooms.map((room) => (
                <option key={room._id} value={room._id}>
                  {room.name} (Capacity: {room.capacity})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Date *</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          <div className="form-group">
            <label>Start Time *</label>
            <input
              type="time"
              name="startTime"
              value={form.startTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>End Time *</label>
            <input
              type="time"
              name="endTime"
              value={form.endTime}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Booking...' : '+ Book Room'}
        </button>
      </form>
    </div>
  );
}
