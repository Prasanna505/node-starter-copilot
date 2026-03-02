const { getWeatherByCity } = require('../services/weatherService');

async function getWeather(req, res, next) {
  try {
    const city = req.params.city || req.query.city;
    if (!city) {
      return res.status(400).json({ error: 'City parameter is required' });
    }

    const weatherData = await getWeatherByCity(city);
    return res.json({ success: true, data: weatherData });
  } catch (err) {
    next(err);
  }
}

module.exports = { getWeather };
