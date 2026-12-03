"use client";

import { useState } from "react";

/**
 * Live preview of an image path, plus a one-click "use its real size": width and height
 * must match the file, or the public page reserves the wrong space while it loads.
 */
export function ImagePreview({
  src,
  alt,
  onSize,
}: {
  src: string;
  alt: string;
  onSize?: (width: number, height: number) => void;
}) {
  const [state, setState] = useState<{
    src: string;
    status: "ok" | "error";
    width?: number;
    height?: number;
  } | null>(null);
  const valid = /^\/[^.].*\.(jpe?g|png|webp|avif|svg)$/i.test(src);
  if (!valid) return null;
  const current = state?.src === src ? state : null;

  return (
    <div className="flex flex-wrap items-start gap-4 md:col-span-2">
      {/* eslint-disable-next-line @next/next/no-img-element -- a raw preview of whatever path is typed */}
      <img
        key={src}
        src={src}
        alt={alt}
        className="max-h-40 w-auto max-w-full rounded-control border border-line bg-canvas object-contain"
        onLoad={(event) =>
          setState({
            src,
            status: "ok",
            width: event.currentTarget.naturalWidth,
            height: event.currentTarget.naturalHeight,
          })
        }
        onError={() => setState({ src, status: "error" })}
      />
      <div className="text-caption text-ink-muted">
        {current?.status === "error" && (
          <p className="text-fault">No image at this path.</p>
        )}
        {current?.status === "ok" && (
          <>
            <p className="tabular-nums">
              File size: {current.width} × {current.height}px
            </p>
            {onSize && current.width && current.height && (
              <button
                type="button"
                onClick={() => onSize(current.width!, current.height!)}
                className="mt-2 inline-flex min-h-8 items-center rounded-control border border-line-strong px-2.5 font-semibold text-ink hover:bg-raised"
              >
                Use these dimensions
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
