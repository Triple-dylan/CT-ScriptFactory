import config from '../config.js';

export default function errorHandler(err, req, res, next) {
  console.error('Unhandled error:', err);

  const status = err.status || 500;
  const response = {
    success: false,
    error: err.message || 'Internal server error',
  };

  if (config.isDev) {
    response.stack = err.stack;
  }

  res.status(status).json(response);
}
