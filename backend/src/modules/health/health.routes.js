import { Router } from 'express';
import { query } from '../../config/db.js';
import { getAiHealth } from '../../services/ai-client.service.js';

const router = Router();

router.get('/', async (_req, res) => {
  const db = await query('SELECT NOW() AS now');
  const ai = await getAiHealth();

  res.status(200).json({
    status: 'ok',
    db: db.rows[0].now,
    ai
  });
});

export default router;
