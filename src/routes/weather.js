const express = require('express');
const { getWeather } = require('../controllers/weatherController');

const router = express.Router();

// GET /api/weather?city=London
router.get('/', getWeather);

// GET /api/weather/London
router.get('/:city', getWeather);

module.exports = router;
