import { BulkUploadForm } from '../components/organization/BulkUploadForm';

export default function OrganizationUploadPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-4 text-2xl font-bold text-slate-800">Organization Bulk Upload</h1>
      <p className="mb-6 text-slate-600">Upload 100+ photos for asynchronous face processing.</p>
      <BulkUploadForm />
    </main>
  );
}
