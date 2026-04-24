import { AppError } from '../../utils/errors.js';
import { processBulkUpload } from './photos.service.js';

export async function bulkUpload(req, res, next) {
  try {
    if (!req.files || req.files.length === 0) {
      throw new AppError('At least one photo is required', 422);
    }

    const { eventName, eventDate } = req.validated.body;

    const photos = await processBulkUpload({
      files: req.files,
      eventName,
      eventDate,
      organizationId: req.user.organizationId,
      uploadedBy: req.user.sub
    });

    return res.status(202).json({ queued: photos.length, photos });
  } catch (error) {
    return next(error);
  }
}
