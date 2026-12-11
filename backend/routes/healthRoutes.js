import express from 'express';

const router = express.Router();

// GET /api/health
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ApplyTrack API is running',
    timestamp: new Date().toISOString(),
  });
});

export default router;
