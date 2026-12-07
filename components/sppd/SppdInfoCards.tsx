import {
  Check,
  CircleDashed,
  ClipboardList,
  FileCheck2,
} from "lucide-react";
import {
  sppdMockDocuments,
  sppdMockInformation,
} from "@/lib/sppdMockData";

const uploadedCount = sppdMockDocuments.filter(
  (document) => document.uploaded,
).length;

export default function SppdInfoCards() {
  return (
    <section
      aria-label="Informasi dan kelengkapan SPPD"
      className="grid grid-cols-1 gap-4 lg:grid-cols-2"
    >
      <article
        aria-labelledby="sppd-information-title"
        className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <header className="mb-5 flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-md bg-blue-50 text-blue-900">
            <ClipboardList aria-hidden="true" className="size-5" />
          </span>
          <h2
            id="sppd-information-title"
            className="text-base font-semibold text-text-primary"
          >
            Informasi SPPD
          </h2>
        </header>
        <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-text-muted">No ST</dt>
            <dd className="mt-1.5 font-mono text-sm font-medium text-text-primary">
              {sppdMockInformation.number}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-text-muted">Tanggal</dt>
            <dd className="mt-1.5 font-mono text-sm font-medium text-text-primary">
              {sppdMockInformation.dates}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-medium text-text-muted">Perihal</dt>
            <dd className="mt-1.5 text-sm font-semibold text-text-primary">
              {sppdMockInformation.subject}
            </dd>
          </div>
        </dl>
      </article>

      <article
        aria-labelledby="document-status-title"
        className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <header className="mb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-md bg-amber-50 text-amber-800">
              <FileCheck2 aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2
                id="document-status-title"
                className="text-base font-semibold text-text-primary"
              >
                Status Kelengkapan
              </h2>
              <p className="mt-0.5 text-xs text-text-muted">
                Dokumen yang sudah diunggah
              </p>
            </div>
          </div>
          <p className="shrink-0 font-mono text-lg font-semibold tabular-nums text-amber-800">
            <span aria-hidden="true">
              {uploadedCount}/{sppdMockDocuments.length}
            </span>
            <span className="sr-only">
              {uploadedCount} dari {sppdMockDocuments.length} dokumen terunggah
            </span>
          </p>
        </header>
        <progress
          aria-label="Kelengkapan dokumen SPPD"
          value={uploadedCount}
          max={sppdMockDocuments.length}
          className="block h-2 w-full overflow-hidden rounded-full"
          style={{ accentColor: "#D97706" }}
        />
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
          {sppdMockDocuments.map((document) => (
            <li
              key={document.name}
              className="flex min-w-0 items-center gap-2 text-xs"
            >
              {document.uploaded ? (
                <Check
                  aria-hidden="true"
                  className="size-4 shrink-0 text-success-green"
                />
              ) : (
                <CircleDashed
                  aria-hidden="true"
                  className="size-4 shrink-0 text-text-muted"
                />
              )}
              <span
                className={
                  document.uploaded
                    ? "truncate text-text-primary"
                    : "truncate text-text-muted"
                }
              >
                {document.name}
              </span>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}
