"use client";

import { useId, useState } from "react";
import type { DragEvent } from "react";
import { FileCheck2, UploadCloud } from "lucide-react";

type FileDropzoneProps = {
  description: string;
  title: string;
};

export default function FileDropzone({
  description,
  title,
}: FileDropzoneProps) {
  const inputId = useId();
  const titleId = `${inputId}-title`;
  const descriptionId = `${inputId}-description`;
  const [fileName, setFileName] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(false);
    setFileName(event.dataTransfer.files.item(0)?.name ?? "");
  }

  return (
    <section aria-labelledby={titleId} className="min-w-0">
      <h3 id={titleId} className="mb-2 text-xs font-semibold text-text-primary">
        {title}
      </h3>
      <label
        htmlFor={inputId}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex min-h-[92px] cursor-pointer flex-col items-center justify-center rounded-md border border-dashed px-3 py-4 text-center transition-colors duration-150 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary-blue ${
          isDragging
            ? "border-primary-blue bg-blue-50"
            : "border-slate-300 bg-slate-50 hover:border-primary-blue hover:bg-blue-50/50"
        }`}
      >
        <input
          id={inputId}
          name={inputId}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          onChange={(event) =>
            setFileName(event.currentTarget.files?.item(0)?.name ?? "")
          }
          className="sr-only"
        />
        {fileName ? (
          <FileCheck2
            aria-hidden="true"
            className="mb-2 size-5 text-success-green"
          />
        ) : (
          <UploadCloud
            aria-hidden="true"
            className="mb-2 size-5 text-primary-blue"
          />
        )}
        <span className="max-w-full truncate text-[0.6875rem] font-medium text-text-primary">
          {fileName || "Seret file ke sini atau pilih file"}
        </span>
        <span id={descriptionId} className="mt-1 text-[0.625rem] text-text-muted">
          {description} · PDF, JPG, PNG
        </span>
      </label>
    </section>
  );
}
