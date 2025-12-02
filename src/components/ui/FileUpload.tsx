interface FileUploadProps {
  label: string;
  accept?: string;
  maxSize?: number; // in MB
  error?: string;
  onChange: (file: File | null) => void;
}

export function FileUpload({ label, accept = "*", maxSize = 5, error, onChange }: FileUploadProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file && maxSize && file.size > maxSize * 1024 * 1024) {
      alert(`File size should be less than ${maxSize}MB`);
      onChange(null);
      e.target.value = "";
    } else {
      onChange(file);
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input type="file" accept={accept} onChange={handleChange} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}