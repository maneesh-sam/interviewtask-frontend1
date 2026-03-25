const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config({ path: '../.env' });

const Room = require('../models/Room');
const User = require('../models/User');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing rooms
    await Room.deleteMany({});

    // Seed rooms
    const rooms = await Room.insertMany([
      { name: 'Alpha', capacity: 4 },
      { name: 'Beta', capacity: 8 },
      { name: 'Gamma', capacity: 12 },
    ]);
    console.log('✅ Rooms seeded:', rooms.map((r) => r.name).join(', '));

    // Seed admin user if not exists
    const adminExists = await User.findOne({ email: 'admin@company.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@company.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('✅ Admin user created: admin@company.com / admin123');
    }

    // Seed employee user if not exists
    const empExists = await User.findOne({ email: 'employee@company.com' });
    if (!empExists) {
      await User.create({
        name: 'Mahesh',
        email: 'employee@company.com',
        password: 'emp123456',
        role: 'employee',
      });
      console.log(
        '✅ Employee user created: employee@company.com / emp123456'
      );
    }

    console.log('\n🎉 Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seedData();
