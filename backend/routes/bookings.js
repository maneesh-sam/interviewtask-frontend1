const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const { protect } = require('../middleware/auth');

// Helper: Check if two time ranges overlap
const hasOverlap = (startA, endA, startB, endB) => {
  // Convert "HH:MM" to minutes for easy comparison
  const toMinutes = (time) => {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  };

  const startAMin = toMinutes(startA);
  const endAMin = toMinutes(endA);
  const startBMin = toMinutes(startB);
  const endBMin = toMinutes(endB);

  // Overlap occurs when one range starts before the other ends
  return startAMin < endBMin && endAMin > startBMin;
};

// @route   GET /api/bookings
// @desc    Get all bookings (with optional filters)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { room, date, sortBy } = req.query;
    const filter = {};

    if (room) filter.room = room;
    if (date) filter.date = date;

    let sortOption = { date: 1, startTime: 1 };
    if (sortBy === 'date_desc') sortOption = { date: -1, startTime: -1 };

    const bookings = await Booking.find(filter)
      .populate('room', 'name capacity')
      .populate('createdBy', 'name email')
      .sort(sortOption);

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/bookings
// @desc    Create a booking
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { employeeName, room, date, startTime, endTime } = req.body;

    // Validate all required fields
    if (!employeeName || !room || !date || !startTime || !endTime) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Validate time format (HH:MM)
    const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
    if (!timeRegex.test(startTime) || !timeRegex.test(endTime)) {
      return res
        .status(400)
        .json({ message: 'Invalid time format. Use HH:MM (24-hour)' });
    }

    // Validate start time is before end time
    const [startH, startM] = startTime.split(':').map(Number);
    const [endH, endM] = endTime.split(':').map(Number);
    if (startH * 60 + startM >= endH * 60 + endM) {
      return res
        .status(400)
        .json({ message: 'Start time must be earlier than end time' });
    }

    // Validate room exists
    const roomDoc = await Room.findById(room);
    if (!roomDoc) {
      return res.status(404).json({ message: 'Room not found' });
    }

    // Check for overlapping bookings on the same room and date
    const existingBookings = await Booking.find({ room, date });
    const overlap = existingBookings.find((b) =>
      hasOverlap(startTime, endTime, b.startTime, b.endTime)
    );

    if (overlap) {
      return res.status(409).json({
        message: `Selected room is already booked for this time. (${overlap.startTime} – ${overlap.endTime})`,
      });
    }

    // Create booking
    const booking = await Booking.create({
      employeeName,
      room,
      date,
      startTime,
      endTime,
      createdBy: req.user._id,
    });

    const populated = await booking.populate('room', 'name capacity');

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/bookings/:id
// @desc    Delete a booking
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Allow deletion by the creator or admin
    if (
      booking.createdBy.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res
        .status(403)
        .json({ message: 'Not authorized to delete this booking' });
    }

    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
