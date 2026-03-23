const express = require('express');
const cors = require('express');
const corsMiddleware = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(corsMiddleware());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const chatRoutes = require('./routes/chat');
const audioRoutes = require('./routes/audio');
const visionRoutes = require('./routes/vision');

app.use('/api/chat', chatRoutes);
app.use('/api/audio', audioRoutes);
app.use('/api/vision', visionRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'GramSaathi API is running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
