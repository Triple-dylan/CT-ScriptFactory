const requests = new Map();
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = 20;

export default function rateLimit(req, res, next) {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();

  if (!requests.has(ip)) {
    requests.set(ip, []);
  }

  const timestamps = requests.get(ip).filter((t) => now - t < WINDOW_MS);
  requests.set(ip, timestamps);

  if (timestamps.length >= MAX_REQUESTS) {
    const oldestInWindow = Math.min(...timestamps);
    const retryAfter = Math.ceil((oldestInWindow + WINDOW_MS - now) / 1000);
    return res.status(429).json({
      success: false,
      error: 'Too many requests. Try again later.',
      retryAfter,
    });
  }

  timestamps.push(now);
  next();
}
