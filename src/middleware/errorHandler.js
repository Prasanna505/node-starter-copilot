function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  const status = err.response ? err.response.status : 500;

  if (status === 404) {
    return res.status(404).json({ error: 'City not found' });
  }

  if (err.message === 'OPENWEATHER_API_KEY is not configured') {
    return res.status(500).json({ error: err.message });
  }

  return res.status(status).json({
    error: err.message || 'Internal server error',
  });
}

module.exports = errorHandler;
