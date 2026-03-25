import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const loginUser = (data) => API.post('/auth/login', data);
export const registerUser = (data) => API.post('/auth/register', data);
export const getMe = () => API.get('/auth/me');

// Rooms
export const getRooms = () => API.get('/rooms');
export const createRoom = (data) => API.post('/rooms', data);
export const deleteRoom = (id) => API.delete(`/rooms/${id}`);

// Bookings
export const getBookings = (params) => API.get('/bookings', { params });
export const createBooking = (data) => API.post('/bookings', data);
export const deleteBooking = (id) => API.delete(`/bookings/${id}`);
