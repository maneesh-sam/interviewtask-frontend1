# Meeting Room Booking System

A full-stack MERN application for booking meeting rooms with JWT auth, role-based access, and overlap detection.

---

## Tech Stack
- **MongoDB** – Database
- **Express.js** – Backend API
- **React.js** – Frontend
- **Node.js** – Runtime

---

## Project Structure

```
meeting-room-booking/
├── backend/
│   ├── config/
│   │   └── seed.js          # Seed rooms + demo users
│   ├── middleware/
│   │   └── auth.js          # JWT protect + adminOnly
│   ├── models/
│   │   ├── User.js
│   │   ├── Room.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── rooms.js
│   │   └── bookings.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/index.js
    │   ├── context/AuthContext.js
    │   ├── components/
    │   │   ├── BookingForm.js
    │   │   ├── BookingList.js
    │   │   └── Navbar.js
    │   ├── pages/
    │   │   ├── AuthPage.js
    │   │   └── Dashboard.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

---

## Setup & Run

### Prerequisites
- Node.js v16+
- MongoDB running locally (or a MongoDB Atlas URI)

---

### 1. Backend Setup

```bash
cd backend
npm install
```

Create your `.env` file:

```bash
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/meeting_room_booking
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d
```

Seed the database (rooms + demo users):

```bash
npm run seed
```

Start the backend:

```bash
npm run dev    # development (nodemon)
# or
npm start      # production
```

---

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend runs on **http://localhost:3000** and proxies API calls to **http://localhost:5000**.

---

## Demo Accounts (after seeding)

| Role     | Email                    | Password    |
|----------|--------------------------|-------------|
| Admin    | admin@company.com        | admin123    |
| Employee | employee@company.com     | emp123456   |

---

## API Endpoints

### Auth
| Method | Endpoint            | Access  | Description        |
|--------|---------------------|---------|--------------------|
| POST   | /api/auth/register  | Public  | Register user      |
| POST   | /api/auth/login     | Public  | Login              |
| GET    | /api/auth/me        | Private | Get current user   |

### Rooms
| Method | Endpoint        | Access       | Description    |
|--------|-----------------|--------------|----------------|
| GET    | /api/rooms      | Private      | Get all rooms  |
| POST   | /api/rooms      | Admin only   | Create room    |
| DELETE | /api/rooms/:id  | Admin only   | Delete room    |

### Bookings
| Method | Endpoint            | Access   | Description              |
|--------|---------------------|----------|--------------------------|
| GET    | /api/bookings       | Private  | Get all (filter by room/date) |
| POST   | /api/bookings       | Private  | Create booking           |
| DELETE | /api/bookings/:id   | Private* | Delete booking           |

*Owner or Admin only

---

## Features
- ✅ JWT Authentication with bcrypt password hashing
- ✅ Role-based access (Admin / Employee)
- ✅ Create bookings with validation
- ✅ Overlap detection — prevents double-booking
- ✅ Filter bookings by room and date
- ✅ Delete bookings (own or admin)
- ✅ Room capacity displayed in list
- ✅ Empty state messaging
- ✅ Responsive design (mobile-friendly)
