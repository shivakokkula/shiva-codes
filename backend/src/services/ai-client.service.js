import axios from 'axios';

const AI_BASE_URL = process.env.AI_SERVICE_URL || 'http://ai-service:8000';

const client = axios.create({
  baseURL: `${AI_BASE_URL}/api/v1`,
  timeout: 30000
});

export async function extractSingleFace(imageUrl, enforceSingleFace = true) {
  const { data } = await client.post('/faces/extract-single', {
    image_url: imageUrl,
    enforce_single_face: enforceSingleFace
  });

  return data;
}

export async function extractBatchFaces(items) {
  const { data } = await client.post('/faces/extract-batch', { items });
  return data;
}

export async function getAiHealth() {
  const { data } = await axios.get(`${AI_BASE_URL}/health`, { timeout: 5000 });
  return data;
}
