const express = require('express');
const logger = require('./middleware/logger');
const rateLimiter = require('./middleware/rateLimiter');
const authRoutes = require('./routes/auth.routes');

const app = express();

app.use(express.json());
app.use(logger);
app.use(rateLimiter);

app.use('/api', authRoutes);

module.exports = app;
