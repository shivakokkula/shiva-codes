import { Router } from 'express';
import { authenticate, requireRole } from '../../middleware/auth.middleware.js';
import { uploadBulkPhotos } from '../../middleware/upload.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import { bulkUpload } from './photos.controller.js';
import { bulkUploadSchema } from './photos.validation.js';

const router = Router();

router.post('/bulk-upload', authenticate, requireRole('org_admin', 'super_admin'), uploadBulkPhotos, validate(bulkUploadSchema), bulkUpload);

export default router;
