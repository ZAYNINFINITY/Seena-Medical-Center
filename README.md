# Seena Medical Center Website

## Overview
This is a full stack website for Seena Medical Center, built with React frontend and Node.js backend with MongoDB database.

## Backend
- Express server in `backend/server.js`
- MongoDB used for storing specialties, doctors, services, and appointments
- API endpoints:
  - GET /api/specialties
  - GET /api/doctors
  - GET /api/services
  - POST /api/appointments

## Frontend
- React app in `frontend/src`
- Fetches data from backend API
- Sections: Home, Specialties, Doctors, Services, Book Appointment

## Setup Instructions

### Backend
1. Install dependencies:
   ```
   cd backend
   npm install express cors mongoose body-parser
   ```
2. Create `.env` file with your MongoDB connection string:
   ```
   MONGODB_URI=your-mongodb-connection-string
   ```
3. Start the backend server:
   ```
   node server.js
   ```

### Frontend
1. Install dependencies:
   ```
   cd frontend
   npm install react react-dom axios
   ```
2. Start the frontend development server:
   ```
   npm start
   ```

## Notes
- The backend connection string is a placeholder; update it with your MongoDB URI.
- No user authentication implemented yet.
- Appointment booking form submits data to backend API.
- Further enhancements can be added as needed.
