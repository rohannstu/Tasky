const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/tasks.cjs');
const authRoutes = require('./routes/auth.cjs');
const authMiddleware = require('./middleware/auth.cjs');
const store = require('./data/store.cjs');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Auth routes (public)
app.use('/api/auth', authRoutes);

// Protected task routes
app.use('/api/tasks', authMiddleware, taskRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Ensure data directory exists and seed default users/tasks on first run
store.ensureSeeded();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});