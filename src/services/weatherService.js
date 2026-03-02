const axios = require('axios');

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

async function getWeatherByCity(city) {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) {
    throw new Error('OPENWEATHER_API_KEY is not configured');
  }

  const response = await axios.get(`${BASE_URL}/weather`, {
    params: {
      q: city,
      appid: apiKey,
      units: 'metric',
    },
  });

  const { name, sys, main, weather, wind } = response.data;
  return {
    city: name,
    country: sys.country,
    temperature: main.temp,
    feelsLike: main.feels_like,
    humidity: main.humidity,
    description: weather[0].description,
    icon: weather[0].icon,
    windSpeed: wind.speed,
  };
}

module.exports = { getWeatherByCity };
