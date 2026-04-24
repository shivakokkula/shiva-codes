import { Queue } from 'bullmq';
import { redis } from '../config/redis.js';

export const photoProcessingQueue = new Queue('photo-processing', {
  connection: redis
});

export async function enqueuePhotoProcessing(jobPayload) {
  return photoProcessingQueue.add('extract-photo-faces', jobPayload, {
    attempts: 3,
    backoff: { type: 'exponential', delay: 3000 },
    removeOnComplete: 1000,
    removeOnFail: 1000
  });
}
