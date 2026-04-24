import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware.js';
import { listMatches } from './matches.controller.js';

const router = Router();

router.get('/', authenticate, listMatches);

export default router;
