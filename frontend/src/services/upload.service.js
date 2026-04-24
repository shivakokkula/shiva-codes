import { api } from './api-client';

export async function bulkUploadPhotos(formData, onUploadProgress) {
  const { data } = await api.post('/photos/bulk-upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress
  });

  return data;
}
