import { query } from '../../config/db.js';
import { extractSingleFace } from '../../services/ai-client.service.js';
import { uploadBufferToStorage } from '../../services/storage.service.js';
import { AppError } from '../../utils/errors.js';
import { loginUser, registerUser, rotateRefreshToken } from './auth.service.js';

export async function register(req, res, next) {
  try {
    if (!req.file) throw new AppError('Selfie file is required', 422);

    const user = await registerUser(req.validated.body);
    const upload = await uploadBufferToStorage(req.file.buffer, req.file.mimetype, `selfies/${user.id}`);

    const extraction = await extractSingleFace(upload.photoUrl, true);

    await query(
      `INSERT INTO user_face_vectors (user_id, model_name, embedding, image_url)
       VALUES ($1, $2, $3::vector, $4)
       ON CONFLICT (user_id) DO UPDATE SET embedding = EXCLUDED.embedding, image_url = EXCLUDED.image_url, updated_at = NOW()`,
      [user.id, extraction.face.model_name, `[${extraction.face.embedding.join(',')}]`, upload.photoUrl]
    );

    return res.status(201).json({ user });
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const data = await loginUser(req.validated.body);
    return res.status(200).json(data);
  } catch (error) {
    return next(error);
  }
}

export async function refresh(req, res, next) {
  try {
    const data = await rotateRefreshToken(req.validated.body.refreshToken);
    return res.status(200).json(data);
  } catch (error) {
    return next(error);
  }
}
