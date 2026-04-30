const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs/promises'); // Use fs.promises for async file operations
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // For parsing application/json

const DB_FILE = path.join(__dirname, 'db.json');

// Helper to read data from db.json
const readDb = async () => {
  try {
    const data = await fs.readFile(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      // If file doesn't exist, return an empty array and create the file
      await fs.writeFile(DB_FILE, JSON.stringify([], null, 2), 'utf8');
      return [];
    }
    console.error("Error reading database file:", error);
    throw error; // Re-throw other errors
  }
};

// Helper to write data to db.json
const writeDb = async (data) => {
  try {
    await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error("Error writing to database file:", error);
    throw error;
  }
};

// Routes

// GET all job applications
app.get('/api/jobs', async (req, res) => {
  try {
    const jobs = await readDb();
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving jobs', error: error.message });
  }
});

// GET a single job application by ID
app.get('/api/jobs/:id', async (req, res) => {
  try {
    const jobs = await readDb();
    const job = jobs.find((j) => j.id === req.params.id);
    if (job) {
      res.json(job);
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving job', error: error.message });
  }
});

// POST a new job application
app.post('/api/jobs', async (req, res) => {
  const { company, position, dateApplied, status, jobLink, notes } = req.body;
  if (!company || !position || !dateApplied || !status) {
    return res.status(400).json({ message: 'Please provide company, position, dateApplied, and status.' });
  }

  const newJob = {
    id: uuidv4(),
    company,
    position,
    dateApplied,
    status,
    jobLink: jobLink || '',
    notes: notes || '',
  };

  try {
    const jobs = await readDb();
    jobs.push(newJob);
    await writeDb(jobs);
    res.status(201).json(newJob);
  } catch (error) {
    res.status(500).json({ message: 'Error adding job', error: error.message });
  }
});

// PUT (update) a job application
app.put('/api/jobs/:id', async (req, res) => {
  const { id } = req.params;
  const { company, position, dateApplied, status, jobLink, notes } = req.body;
  if (!company || !position || !dateApplied || !status) {
    return res.status(400).json({ message: 'Please provide company, position, dateApplied, and status.' });
  }

  try {
    let jobs = await readDb();
    const jobIndex = jobs.findIndex((j) => j.id === id);

    if (jobIndex !== -1) {
      jobs[jobIndex] = {
        ...jobs[jobIndex],
        company,
        position,
        dateApplied,
        status,
        jobLink: jobLink || '',
        notes: notes || '',
      };
      await writeDb(jobs);
      res.json(jobs[jobIndex]);
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error updating job', error: error.message });
  }
});

// DELETE a job application
app.delete('/api/jobs/:id', async (req, res) => {
  const { id } = req.params;

  try {
    let jobs = await readDb();
    const initialLength = jobs.length;
    jobs = jobs.filter((j) => j.id !== id);

    if (jobs.length < initialLength) {
      await writeDb(jobs);
      res.status(204).send(); // No Content
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error deleting job', error: error.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
