const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error(err));

// Routes
app.get('/', (req, res) => {
  res.send('Portfolio Backend Running');
});

// Projects Route
const projectsRouter = require('./Models/Routes/projects');
app.use('/api/projects', projectsRouter);

// Skills Route
const skillsRouter = require('./Models/Routes/skills');
app.use('/api/skills', skillsRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});