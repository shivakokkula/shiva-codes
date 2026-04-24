import multer from 'multer';

const storage = multer.memoryStorage();

export const uploadSingleSelfie = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 }
}).single('selfie');

export const uploadBulkPhotos = multer({
  storage,
  limits: { fileSize: 12 * 1024 * 1024, files: 250 }
}).array('photos', 250);
