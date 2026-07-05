const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./server/config/db');
const path = require('path');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./server/routes/authRoutes'));
app.use('/api/products', require('./server/routes/productRoutes'));
app.use('/api/orders', require('./server/routes/orderRoutes'));

// Serve static frontend in production or local
app.use(express.static(path.join(__dirname, 'client')));

app.get(/^.*$/, (req, res) => {
    res.sendFile(path.resolve(__dirname, 'client', 'index.html'));
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
