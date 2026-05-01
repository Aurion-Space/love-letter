import { Router } from 'express';
import lettersRouter from './letters.js';

const router = Router();

// Health check endpoint
router.get('/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'Love Letters API'
    }
  });
});

// Mount letters routes
router.use('/letters', lettersRouter);

export default router;
