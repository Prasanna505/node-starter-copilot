# node-starter-copilot

A Node.js and Express.js backend app for getting weather details using the [OpenWeatherMap API](https://openweathermap.org/api).

## Features

- Get current weather by city name (via path param or query string)
- Returns temperature, humidity, wind speed, weather description, and more
- JSON error responses with appropriate HTTP status codes

## Prerequisites

- Node.js v18+
- An [OpenWeatherMap API key](https://home.openweathermap.org/users/sign_up) (free tier works)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env
# Edit .env and set your OPENWEATHER_API_KEY

# 3. Start the server
npm start
```

The server will start on `http://localhost:3000` by default.

## API Endpoints

### Health Check

```
GET /health
```

**Response:**
```json
{ "status": "ok" }
```

### Get Weather by City

```
GET /api/weather/:city
GET /api/weather?city=:city
```

**Example:**
```
GET /api/weather/London
GET /api/weather?city=London
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "city": "London",
    "country": "GB",
    "temperature": 15.2,
    "feelsLike": 13.8,
    "humidity": 80,
    "description": "light rain",
    "icon": "10d",
    "windSpeed": 5.1
  }
}
```

**Error Responses:**
| Status | Description |
|--------|-------------|
| 400 | City parameter is missing |
| 404 | City not found |
| 500 | Server error or missing API key |

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: `3000`) |
| `OPENWEATHER_API_KEY` | Yes | Your OpenWeatherMap API key |

## Running Tests

```bash
npm test
```

## Project Structure

```
src/
├── app.js                    # Express app setup
├── server.js                 # Server entry point
├── controllers/
│   └── weatherController.js  # Request handlers
├── middleware/
│   └── errorHandler.js       # Global error handler
├── routes/
│   └── weather.js            # Weather routes
└── services/
    └── weatherService.js     # OpenWeatherMap API client
tests/
└── weather.test.js           # Jest + Supertest tests
```
