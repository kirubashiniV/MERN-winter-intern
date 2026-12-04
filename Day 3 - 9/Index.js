const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']); // Forces Node to use Google/Cloudflare DNS


const express = require('express');
const mongoose = require('mongoose');
const College = require('./model/for'); // Make sure this path is correct

const app = express();
const PORT = 3000;

app.use(express.json());


const dbURI = "mongodb+srv://kirubashiniv2025aids_db_user:45Y6p5iFfTyhuKX7@cluster0.xhfdp1w.mongodb.net/collegeDB?retryWrites=true&w=majority";

mongoose.connect(dbURI)
  .then(() => console.log('✅ MongoDB Atlas Connected successfully!'))
  .catch((err) => console.log('❌ MongoDB Atlas Error:', err.message));

app.get('/', (req, res) => {
  res.send('Welcome to Student Management API!');
});


app.post('/colleges', async (req, res) => {
  try {
    const newCollege = await College.create(req.body);
    res.status(201).json(newCollege);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


app.get('/colleges', async (req, res) => {
  try {
    const colleges = await College.find();
    res.status(200).json(colleges);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch colleges." });
  }
});


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});