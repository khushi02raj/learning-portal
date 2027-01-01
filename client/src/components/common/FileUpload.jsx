import { Upload } from "lucide-react";

function FileUpload({ id, label, hint, accept, file, onSelect }) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed p-6 text-center transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 hover:bg-muted/50"
    >
      <Upload className="size-5 text-muted-foreground" aria-hidden="true" />
      <span className="max-w-full truncate text-sm font-medium">
        {file ? file.name : label}
      </span>
      {hint && <span className="text-sm text-muted-foreground">{hint}</span>}
      <input
        id={id}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(event) => onSelect(event.target.files[0] ?? null)}
      />
    </label>
  );
}

export default FileUpload;
