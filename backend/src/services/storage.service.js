import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { randomUUID } from 'node:crypto';
import { env } from '../config/env.js';

const s3 = new S3Client({
  region: env.s3Region,
  endpoint: env.s3Endpoint || undefined,
  forcePathStyle: env.s3ForcePathStyle,
  credentials: env.s3AccessKey && env.s3SecretKey
    ? { accessKeyId: env.s3AccessKey, secretAccessKey: env.s3SecretKey }
    : undefined
});

export async function uploadBufferToStorage(buffer, mimetype, prefix = 'uploads') {
  const key = `${prefix}/${Date.now()}-${randomUUID()}`;

  await s3.send(new PutObjectCommand({
    Bucket: env.s3Bucket,
    Key: key,
    Body: buffer,
    ContentType: mimetype
  }));

  const base = env.s3Endpoint || `https://${env.s3Bucket}.s3.${env.s3Region}.amazonaws.com`;
  const photoUrl = env.s3Endpoint ? `${base}/${env.s3Bucket}/${key}` : `${base}/${key}`;

  return { key, photoUrl };
}
