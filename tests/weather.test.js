const request = require('supertest');
const axios = require('axios');
const app = require('../src/app');

jest.mock('axios');

const mockWeatherResponse = {
  data: {
    name: 'London',
    sys: { country: 'GB' },
    main: { temp: 15, feels_like: 13, humidity: 80 },
    weather: [{ description: 'light rain', icon: '10d' }],
    wind: { speed: 5.1 },
  },
};

describe('GET /health', () => {
  it('returns status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});

describe('GET /api/weather/:city', () => {
  beforeEach(() => {
    process.env.OPENWEATHER_API_KEY = 'test-api-key';
  });

  afterEach(() => {
    jest.clearAllMocks();
    delete process.env.OPENWEATHER_API_KEY;
  });

  it('returns weather data for a valid city', async () => {
    axios.get.mockResolvedValueOnce(mockWeatherResponse);

    const res = await request(app).get('/api/weather/London');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.city).toBe('London');
    expect(res.body.data.country).toBe('GB');
    expect(res.body.data.temperature).toBe(15);
    expect(res.body.data.description).toBe('light rain');
  });

  it('returns weather data via query param', async () => {
    axios.get.mockResolvedValueOnce(mockWeatherResponse);

    const res = await request(app).get('/api/weather?city=London');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.city).toBe('London');
  });

  it('returns 400 when city param is missing', async () => {
    const res = await request(app).get('/api/weather');
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('City parameter is required');
  });

  it('returns 404 when city is not found', async () => {
    const error = new Error('Not Found');
    error.response = { status: 404 };
    axios.get.mockRejectedValueOnce(error);

    const res = await request(app).get('/api/weather/UnknownCity12345');
    expect(res.status).toBe(404);
    expect(res.body.error).toBe('City not found');
  });

  it('returns 500 when API key is not configured', async () => {
    delete process.env.OPENWEATHER_API_KEY;

    const res = await request(app).get('/api/weather/London');
    expect(res.status).toBe(500);
    expect(res.body.error).toBe('OPENWEATHER_API_KEY is not configured');
  });
});
