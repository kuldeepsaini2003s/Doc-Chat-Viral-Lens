"use client";

import type { UploadState } from "@/features/chat/types";

type UploadIndicatorProps = {
  upload: UploadState;
};

export function UploadIndicator({ upload }: UploadIndicatorProps) {
  if (!upload.isUploading && !upload.justFinished) return null;

  const isProcessing = upload.isUploading && upload.percent >= 100;
  const radius = 9;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - upload.percent / 100);

  return (
    <div className="mb-2 flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-neutral-200 shadow-lg">
      {upload.isUploading ? (
        <>
          <svg width="22" height="22" viewBox="0 0 24 24" className={isProcessing ? "animate-spin" : ""}>
            <circle cx="12" cy="12" r={radius} fill="none" stroke="currentColor" strokeWidth="2.5" className="text-raised" />
            <circle
              cx="12"
              cy="12"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={isProcessing ? circumference * 0.75 : offset}
              transform="rotate(-90 12 12)"
              className="text-neutral-100 transition-all"
            />
          </svg>
          <span>{isProcessing ? "Processing…" : "Uploading…"}</span>
        </>
      ) : (
        <span className="text-emerald-400">Added {upload.justFinished}</span>
      )}
    </div>
  );
}
