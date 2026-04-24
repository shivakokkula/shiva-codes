import { Router } from 'express';
import { uploadSingleSelfie } from '../../middleware/upload.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import { login, refresh, register } from './auth.controller.js';
import { loginSchema, refreshSchema, registerSchema } from './auth.validation.js';

const router = Router();

router.post('/register', uploadSingleSelfie, validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.post('/refresh', validate(refreshSchema), refresh);

export default router;
