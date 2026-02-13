import { useState } from "react";
import type { ImageSource } from "../types/exam";

interface ImageViewerProps {
  source: ImageSource;
}

export function ImageViewer({ source }: ImageViewerProps) {
  const [isZoomed, setIsZoomed] = useState(false);

  if (source.type === "screenshot") {
    return (
      <>
        <div
          className="border border-gray-200 rounded-lg overflow-hidden cursor-pointer bg-white"
          onClick={() => setIsZoomed(true)}
        >
          <img
            src={source.src}
            alt={source.alt}
            className="w-full h-auto"
            loading="lazy"
          />
          <div className="text-xs text-gray-500 text-center py-1 bg-gray-50">
            Page {source.pageNumber} — Click to zoom
          </div>
        </div>

        {isZoomed && (
          <div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setIsZoomed(false)}
          >
            <div className="relative max-w-4xl max-h-[90vh] overflow-auto">
              <img
                src={source.src}
                alt={source.alt}
                className="max-w-none"
                style={{ width: "100%", height: "auto" }}
              />
              <button
                onClick={() => setIsZoomed(false)}
                className="absolute top-2 right-2 bg-white/90 rounded-full p-2 shadow-lg hover:bg-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="w-6 h-6"
                >
                  <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  // Future: generated type
  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 text-center text-gray-500">
      Image not available
    </div>
  );
}
