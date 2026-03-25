const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    employeeName: {
      type: String,
      required: [true, 'Employee name is required'],
      trim: true,
    },
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Room',
      required: [true, 'Room is required'],
    },
    date: {
      type: String, // stored as "YYYY-MM-DD"
      required: [true, 'Date is required'],
    },
    startTime: {
      type: String, // stored as "HH:MM"
      required: [true, 'Start time is required'],
    },
    endTime: {
      type: String, // stored as "HH:MM"
      required: [true, 'End time is required'],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
