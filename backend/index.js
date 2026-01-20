// TSA/backend/index.js
const express = require('express');
const cors = require('cors');
const connection = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS specifically for the frontend origin (fixes "Failed to fetch/add")
app.use(cors({
  origin: 'http://localhost:5173',          // ← Your frontend URL
  methods: ['GET', 'POST', 'DELETE'],       // Allowed methods
  allowedHeaders: ['Content-Type'],         // Allowed headers
  credentials: true                         // If you ever add auth
}));

// Parse JSON bodies
app.use(express.json());

// GET /students - Fetch all students
app.get('/students', (req, res) => {
  const query = 'SELECT * FROM students';
  connection.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching students:', err);
      return res.status(500).json({ error: 'Failed to fetch students' });
    }
    res.json(results);
  });
});

// POST /students - Add a new student
app.post('/students', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  const query = 'INSERT INTO students (name, email) VALUES (?, ?)';
  connection.query(query, [name, email], (err, result) => {
    if (err) {
      console.error('Error adding student:', err);
      return res.status(500).json({ error: 'Failed to add student' });
    }
    res.json({ id: result.insertId, name, email });
  });
});

// DELETE /students/:id - Delete a student
app.delete('/students/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM students WHERE id = ?';
  connection.query(query, [id], (err, result) => {
    if (err) {
      console.error('Error deleting student:', err);
      return res.status(500).json({ error: 'Failed to delete student' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ message: 'Student deleted successfully' });
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});