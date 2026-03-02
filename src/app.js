const express = require('express');
const weatherRouter = require('./routes/weather');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/weather', weatherRouter);

app.use(errorHandler);

module.exports = app;
