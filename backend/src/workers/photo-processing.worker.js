import { Worker } from 'bullmq';
import { redis } from '../config/redis.js';
import { query } from '../config/db.js';
import { extractBatchFaces } from '../services/ai-client.service.js';

export const photoProcessingWorker = new Worker(
  'photo-processing',
  async (job) => {
    const { photoId, photoUrl, organizationId } = job.data;

    await query(`UPDATE event_photos SET processing_status = 'processing' WHERE id = $1`, [photoId]);

    const extraction = await extractBatchFaces([{ image_url: photoUrl, enforce_single_face: false }]);
    const [result] = extraction.results;

    if (!result.success || !result.faces?.length) {
      await query(`UPDATE event_photos SET processing_status = 'failed' WHERE id = $1`, [photoId]);
      throw new Error(result.error || 'No faces extracted');
    }

    for (const face of result.faces) {
      await query(
        `INSERT INTO photo_face_vectors (
          photo_id, organization_id, model_name, embedding,
          bbox_x, bbox_y, bbox_width, bbox_height, confidence
        ) VALUES ($1, $2, $3, $4::vector, $5, $6, $7, $8, $9)`,
        [
          photoId,
          organizationId,
          face.model_name,
          `[${face.embedding.join(',')}]`,
          face.bbox.x,
          face.bbox.y,
          face.bbox.width,
          face.bbox.height,
          face.confidence
        ]
      );
    }

    await query(
      `UPDATE event_photos SET processing_status = 'processed', faces_detected = $2 WHERE id = $1`,
      [photoId, result.faces.length]
    );
  },
  { connection: redis }
);
