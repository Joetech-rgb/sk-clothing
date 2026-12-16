"use client";

import { useState } from "react";

/** A large picture with a row of thumbnails to switch between pictures. */
export function ProductGallery({
  images,
  name,
}: {
  images: { url: string; alt: string }[];
  name: string;
}) {
  const [index, setIndex] = useState(0);
  const current = images[index];

  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-square w-full overflow-hidden rounded-card bg-surface-muted">
        {current && (
          <img
            src={current.url}
            alt={current.alt || name}
            fetchPriority={index === 0 ? "high" : undefined}
            decoding="async"
            className="h-full w-full object-cover"
          />
        )}
      </div>
      {images.length > 1 && (
        <ul className="flex gap-2 overflow-x-auto pb-1">
          {images.map((image, i) => (
            <li key={image.url} className="shrink-0">
              <button
                type="button"
                aria-label={`Show picture ${i + 1} of ${images.length}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`h-16 w-16 overflow-hidden rounded-control border-2 ${
                  i === index ? "border-accent" : "border-transparent"
                }`}
              >
                <img
                  src={image.url}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
