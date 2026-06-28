const express = require('express');
const router = express.Router();
const { hashPassword, comparePassword } = require('../utils/auth.cjs');
const { signToken } = require('../utils/jwt.cjs');
const store = require('../data/store.cjs');

router.post('/register', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  const existingUser = store.findUserByEmail(email);
  if (existingUser) {
    return res.status(409).json({ error: 'Email already registered' });
  }

  const hashedPassword = hashPassword(password);
  const user = store.createUser({ name, email, password: hashedPassword });

  const token = signToken(user.id);

  res.status(201).json({
    user: { id: user.id, name: user.name, email: user.email },
    token
  });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const user = store.findUserByEmail(email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const isValid = comparePassword(password, user.password);
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = signToken(user.id);

  res.json({
    user: { id: user.id, name: user.name, email: user.email },
    token
  });
});

router.get('/me', (req, res) => {
  // This route expects auth middleware to be applied at the router level
  // For simplicity, we'll check the header here
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  const token = authHeader.split(' ')[1];
  const jwt = require('../utils/jwt.cjs');
  const decoded = jwt.verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  const user = store.findUserById(decoded.userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({ user: { id: user.id, name: user.name, email: user.email } });
});

module.exports = router;