import * as React from "react";
import { cn } from "../../utils/cn";

export interface FileUploadProps {
  /** Callback fired when the selected files list changes. */
  onFilesChange?: (files: File[]) => void;
  /** Accepted file types (MIME types or extensions). */
  accept?: string;
  /** Allows selecting multiple files. */
  multiple?: boolean;
  /** Disables file selection and dropzone interaction. */
  disabled?: boolean;
  /** Primary dropzone prompt text. */
  label?: string;
  /** Secondary helper text. */
  description?: string;
  className?: string;
}

/**
 * Accessible file selection and drag-and-drop upload component.
 */
export const FileUpload = React.forwardRef<HTMLInputElement, FileUploadProps>(
  (
    {
      onFilesChange,
      accept,
      multiple = false,
      disabled = false,
      label = "Click to upload or drag and drop",
      description,
      className,
    },
    ref
  ) => {
    const [files, setFiles] = React.useState<File[]>([]);
    const [isDragging, setIsDragging] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement | null>(null);

    React.useImperativeHandle(
      ref,
      () => inputRef.current as HTMLInputElement,
      []
    );

    const updateFiles = (incoming: FileList | null) => {
      if (!incoming || disabled) return;
      const next = Array.from(incoming);
      setFiles(next);
      onFilesChange?.(next);
    };

    const removeFile = (index: number) => {
      const next = files.filter((_, i) => i !== index);
      setFiles(next);
      onFilesChange?.(next);
    };

    return (
      <div className={cn("w-full space-y-2", className)}>
        <div
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-disabled={disabled || undefined}
          onClick={() => !disabled && inputRef.current?.click()}
          onKeyDown={(e) => {
            if (!disabled && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            updateFiles(e.dataTransfer.files);
          }}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-border bg-background p-6 text-center transition-colors",
            "hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            isDragging && "border-primary bg-muted",
            disabled && "cursor-not-allowed opacity-50"
          )}
        >
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            onChange={(e) => updateFiles(e.target.files)}
            className="hidden"
          />
          <p className="text-sm font-medium text-foreground">{label}</p>
          {description && (
            <p className="mt-1 text-xs text-muted-foreground">{description}</p>
          )}
        </div>

        {files.length > 0 && (
          <ul className="space-y-1">
            {files.map((file, idx) => (
              <li
                key={`${file.name}-${idx}`}
                className="flex items-center justify-between rounded border border-border px-3 py-1.5 text-xs"
              >
                <span className="truncate text-foreground">{file.name}</span>
                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => removeFile(idx)}
                  className="ml-2 text-muted-foreground hover:text-destructive"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);

FileUpload.displayName = "FileUpload";
