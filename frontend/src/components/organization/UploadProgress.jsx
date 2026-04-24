export function UploadProgress({ progress }) {
  return (
    <div className="space-y-2">
      <div className="h-2 w-full rounded bg-slate-200">
        <div className="h-2 rounded bg-brand-600 transition-all" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-sm text-slate-600">Upload progress: {progress}%</p>
    </div>
  );
}
