import { MapPin } from "lucide-react";
import { sppdMockGpsPhoto, sppdMockUploads } from "@/lib/sppdMockData";
import FileDropzone from "./FileDropzone";

export default function SppdDocumentsCard() {
  return (
    <article
      aria-labelledby="sppd-documents-title"
      className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <header className="mb-5">
        <h2
          id="sppd-documents-title"
          className="text-base font-semibold text-text-primary"
        >
          Dokumen & Bukti Perjalanan
        </h2>
        <p className="mt-1 text-xs leading-5 text-text-muted">
          File hanya ditampilkan sebagai mockup dan tidak dikirim ke server.
        </p>
      </header>

      <section aria-label="Upload dokumen" className="space-y-4">
        {sppdMockUploads.map((upload) => (
          <FileDropzone
            key={upload.id}
            title={upload.title}
            description={upload.description}
          />
        ))}
      </section>

      <figure
        aria-labelledby="gps-photo-caption"
        className="relative mt-5 h-36 overflow-hidden rounded-lg border border-slate-200 bg-slate-100"
      >
        <div
          role="img"
          aria-label={`Foto perjalanan mockup dengan lokasi GPS ${sppdMockGpsPhoto.location}`}
          className="absolute inset-0 overflow-hidden"
        >
          <span
            aria-hidden="true"
            className="absolute -left-8 top-8 h-2 w-[130%] rotate-[-14deg] rounded-full bg-white/70"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/4 top-0 h-[150%] w-2 rotate-[24deg] rounded-full bg-white/70"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-4 right-8 h-2 w-2 rounded-full bg-success-green/60"
          />
          <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-slate-300 bg-white text-danger-red">
            <MapPin aria-hidden="true" className="size-6" />
          </span>
        </div>
        <figcaption
          id="gps-photo-caption"
          className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-sidebar/90 px-3.5 py-2.5 text-[0.625rem] text-white"
        >
          <span className="inline-flex min-w-0 items-center gap-1.5 font-medium">
            <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="truncate">GPS · {sppdMockGpsPhoto.location}</span>
          </span>
          <time
            dateTime="2026-12-10T09:42:00+07:00"
            className="shrink-0 font-mono tabular-nums"
          >
            {sppdMockGpsPhoto.timestamp}
          </time>
        </figcaption>
      </figure>
    </article>
  );
}
