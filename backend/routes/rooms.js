const express = require('express');
const router = express.Router();
const Room = require('../models/Room');
const { protect, adminOnly } = require('../middleware/auth');

// @route   GET /api/rooms
// @desc    Get all rooms
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const rooms = await Room.find().sort({ name: 1 });
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/rooms
// @desc    Create a room (Admin only)
// @access  Private/Admin
router.post('/', protect,async (req, res) => {
  try {
    const { name, capacity } = req.body;

    if (!name || !capacity) {
      return res
        .status(400)
        .json({ message: 'Room name and capacity are required' });
    }

    if (capacity < 1) {
      return res
        .status(400)
        .json({ message: 'Capacity must be at least 1' });
    }

    const existing = await Room.findOne({ name });
    if (existing) {
      return res
        .status(400)
        .json({ message: 'A room with this name already exists' });
    }

    const room = await Room.create({ name, capacity });
    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/rooms/:id
// @desc    Delete a room (Admin only)
// @access  Private/Admin
router.delete('/:id', protect, async (req, res) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);
    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }
    res.json({ message: 'Room deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
