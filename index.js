const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS
app.use(cors());

// Parse incoming JSON bodies
app.use(express.json());

// In-memory storage of goals
let goals = [];

// GET /goals - return all goals
app.get('/goals', (req, res) => {
  res.json(goals);
});

// POST /goals - add a new goal
app.post('/goals', (req, res) => {
  const { title, deadline, createdBy, type } = req.body;

  if (!title || !deadline || !createdBy || !type) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newGoal = { title, deadline, createdBy, type };
  goals.push(newGoal);

  res.status(201).json(newGoal);
});

// Start the server on Railway-assigned port
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
