const express = require('express');
const router = express.Router();
const store = require('../data/store.cjs');

// All routes below require authMiddleware to be applied
// authMiddleware sets req.userId

router.get('/', (req, res) => {
  const tasks = store.getAll(req.userId);
  res.json(tasks);
});

router.post('/', (req, res) => {
  const task = store.create(req.userId, req.body);
  res.status(201).json(task);
});

router.put('/:id', (req, res) => {
  const task = store.update(req.userId, req.params.id, req.body);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

router.patch('/:id/status', (req, res) => {
  const { status } = req.body;
  const task = store.update(req.userId, req.params.id, { status });
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

router.delete('/:id', (req, res) => {
  const success = store.delete(req.userId, req.params.id);
  if (!success) return res.status(404).json({ error: 'Task not found' });
  res.json({ success: true });
});

module.exports = router;