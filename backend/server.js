const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection string placeholder
const mongoURI = 'your-mongodb-connection-string-here';

// Connect to MongoDB
mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

// Define Schemas
const SpecialtySchema = new mongoose.Schema({
  category: String,
  name: String,
});

const DoctorSchema = new mongoose.Schema({
  name: String,
  qualifications: String,
  title: String,
  experience: String,
  timings: String,
  specialties: [String],
  services: [String],
  location: String,
});

const ServiceSchema = new mongoose.Schema({
  name: String,
});

const AppointmentSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  date: Date,
  doctor: String,
  createdAt: { type: Date, default: Date.now },
});

// Define Models
const Specialty = mongoose.model('Specialty', SpecialtySchema);
const Doctor = mongoose.model('Doctor', DoctorSchema);
const Service = mongoose.model('Service', ServiceSchema);
const Appointment = mongoose.model('Appointment', AppointmentSchema);

// API Endpoints

// Get specialties grouped by category
app.get('/api/specialties', async (req, res) => {
  try {
    const specialties = await Specialty.find();
    const grouped = specialties.reduce((acc, spec) => {
      if (!acc[spec.category]) acc[spec.category] = [];
      acc[spec.category].push(spec);
      return acc;
    }, {});
    res.json(grouped);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch specialties' });
  }
});

// Get doctors
app.get('/api/doctors', async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch doctors' });
  }
});

// Get services
app.get('/api/services', async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

// Create appointment
app.post('/api/appointments', async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).json({ message: 'Appointment booked successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to book appointment' });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
