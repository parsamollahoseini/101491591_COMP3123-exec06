const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

// Import routes
const noteRoutes = require('./routes/NoteRoutes');

// Get environment variables
const DB_URL = process.env.DB_URL || "mongodb://localhost:27017/comp3123_week06_notes";
const PORT = process.env.PORT || 8081;

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root route
app.get('/', (req, res) => {
    res.send("<h1>Welcome to Note taking application - Week06 Exercise</h1>");
});

// API routes
app.use('/api', noteRoutes);

// Connect to the database (NO deprecated options!)
mongoose.connect(DB_URL).then(() => {
    console.log("Successfully connected to the database mongoDB Atlas Server");
    app.listen(PORT, () => {
        console.log(`Server is listening on port ${PORT}`);
    });
}).catch(err => {
    console.log('Could not connect to the database. Exiting now...', err);
    process.exit();
});