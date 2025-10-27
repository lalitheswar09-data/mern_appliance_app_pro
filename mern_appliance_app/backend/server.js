require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
app.use(cors()); app.use(express.json());
const authRoutes = require('./routes/auth');
const applianceRoutes = require('./routes/appliances');
const analyticsRoutes = require('./routes/analytics');
app.use('/api/auth', authRoutes);
app.use('/api/appliances', applianceRoutes);
app.use('/api/analytics', analyticsRoutes);
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/appliance_db";
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> { console.log('MongoDB connected'); app.listen(PORT, ()=> console.log('Server running on port', PORT)); })
  .catch(err => console.error('MongoDB connection error', err));