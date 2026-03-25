import React, { useState } from 'react';
import { deleteBooking } from '../api';
import toast from 'react-hot-toast';

export default function BookingList({ bookings, rooms, onDelete, user }) {
  const [filterRoom, setFilterRoom] = useState('');
  const [filterDate, setFilterDate] = useState('');

  const filtered = bookings.filter((b) => {
    const roomMatch = filterRoom ? b.room?._id === filterRoom : true;
    const dateMatch = filterDate ? b.date === filterDate : true;
    return roomMatch && dateMatch;
  });

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this booking?')) return;
    try {
      await deleteBooking(id);
      toast.success('Booking deleted');
      onDelete();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete');
    }
  };

  const formatDate = (dateStr) => {
    const [year, month, day] = dateStr.split('-');
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${day} ${months[parseInt(month) - 1]} ${year}`;
  };

  const canDelete = (booking) => {
    return (
      user?.role === 'admin' ||
      booking.createdBy?._id === user?._id
    );
  };

  return (
    <div className="card">
      <div className="list-header">
        <h2 className="card-title">📋 All Bookings</h2>
        <div className="filters">
          <select
            value={filterRoom}
            onChange={(e) => setFilterRoom(e.target.value)}
          >
            <option value="">All Rooms</option>
            {rooms.map((room) => (
              <option key={room._id} value={room._id}>
                {room.name}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
          />
          {(filterRoom || filterDate) && (
            <button
              className="btn-clear"
              onClick={() => { setFilterRoom(''); setFilterDate(''); }}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span>🗓️</span>
          <p>No bookings found</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Room</th>
                <th>Capacity</th>
                <th>Date</th>
                <th>Start</th>
                <th>End</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((booking) => (
                <tr key={booking._id}>
                  <td>
                    <span className="employee-name">{booking.employeeName}</span>
                  </td>
                  <td>
                    <span className={`room-badge room-${booking.room?.name?.toLowerCase()}`}>
                      {booking.room?.name || 'N/A'}
                    </span>
                  </td>
                  <td>{booking.room?.capacity || '-'}</td>
                  <td>{formatDate(booking.date)}</td>
                  <td><span className="time-badge">{booking.startTime}</span></td>
                  <td><span className="time-badge">{booking.endTime}</span></td>
                  <td>
                    {canDelete(booking) && (
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(booking._id)}
                        title="Delete booking"
                      >
                        🗑️
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="booking-count">{filtered.length} booking{filtered.length !== 1 ? 's' : ''} shown</p>
    </div>
  );
}
