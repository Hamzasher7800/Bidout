"use client";

import { UploadCloud, FileText } from "lucide-react";
import { attachments } from "@/lib/data";

export function Attachments() {
  return (
    <div className="max-w-3xl">
      <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line bg-gray-1 px-6 py-10 text-center transition-colors hover:border-primary hover:bg-primary-softer">
        <UploadCloud size={28} className="text-primary" />
        <p className="text-sm font-medium text-secondary">
          Click to upload or drag &amp; drop
        </p>
        <p className="text-xs text-gray-4">PDF, DOCX, XLSX up to 10MB</p>
        <input type="file" className="hidden" multiple />
      </label>

      <div className="mt-5 divide-y divide-line rounded-2xl border border-line">
        {attachments.map((a) => (
          <div key={a.id} className="flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <FileText size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-secondary">
                {a.name}
              </p>
              <p className="text-xs text-gray-4">
                {a.comment} • {a.size} • {a.uploadedBy}
              </p>
            </div>
            <span className="hidden text-xs text-gray-4 sm:block">{a.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
