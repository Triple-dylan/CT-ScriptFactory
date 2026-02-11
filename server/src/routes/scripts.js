import { Router } from 'express';
import config from '../config.js';
import validateRequest from '../middleware/validateRequest.js';
import rateLimit from '../middleware/rateLimit.js';
import { generate } from '../services/scriptGenerator.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    mockMode: config.isMockMode,
    timestamp: new Date().toISOString(),
  });
});

router.post('/generate', rateLimit, validateRequest, async (req, res, next) => {
  try {
    const scripts = await generate(req.body);
    res.json({
      success: true,
      isMockMode: config.isMockMode,
      scripts,
      metadata: {
        generatedAt: new Date().toISOString(),
        model: config.isMockMode ? 'mock' : (req.body.model || 'claude-sonnet-4-20250514'),
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
