import { useState } from 'react';
import { bulkUploadPhotos } from '../../services/upload.service';
import { UploadProgress } from './UploadProgress';

export function BulkUploadForm() {
  const [files, setFiles] = useState([]);
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!files.length) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('eventName', eventName);
      formData.append('eventDate', eventDate);
      files.forEach((file) => formData.append('photos', file));

      await bulkUploadPhotos(formData, (evt) => {
        const percent = evt.total ? Math.round((evt.loaded / evt.total) * 100) : 0;
        setProgress(percent);
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-4 rounded-2xl bg-white p-6 shadow-card" onSubmit={onSubmit}>
      <input className="w-full rounded-lg border px-3 py-2" placeholder="Event name" value={eventName} onChange={(e) => setEventName(e.target.value)} required />
      <input type="date" className="w-full rounded-lg border px-3 py-2" value={eventDate} onChange={(e) => setEventDate(e.target.value)} required />
      <input type="file" accept="image/*" multiple onChange={(e) => setFiles(Array.from(e.target.files || []))} />
      {loading && <UploadProgress progress={progress} />}
      <button disabled={loading} className="rounded-lg bg-brand-600 px-4 py-2 text-white">
        {loading ? 'Uploading...' : 'Upload Photos'}
      </button>
    </form>
  );
}
