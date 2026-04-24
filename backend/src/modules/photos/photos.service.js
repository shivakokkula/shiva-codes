import { query } from '../../config/db.js';
import { uploadBufferToStorage } from '../../services/storage.service.js';
import { enqueuePhotoProcessing } from '../../queues/photo-processing.queue.js';

export async function processBulkUpload({ files, eventName, eventDate, organizationId, uploadedBy }) {
  const inserted = [];

  for (const file of files) {
    const upload = await uploadBufferToStorage(file.buffer, file.mimetype, `events/${organizationId}`);
    const create = await query(
      `INSERT INTO event_photos (organization_id, uploaded_by, storage_key, photo_url, event_name, event_date, processing_status)
       VALUES ($1, $2, $3, $4, $5, $6, 'queued')
       RETURNING id, photo_url, event_name, event_date, processing_status`,
      [organizationId, uploadedBy, upload.key, upload.photoUrl, eventName, eventDate]
    );

    const photo = create.rows[0];
    inserted.push(photo);

    await enqueuePhotoProcessing({
      photoId: photo.id,
      photoUrl: photo.photo_url,
      organizationId,
      eventName,
      eventDate
    });
  }

  return inserted;
}
