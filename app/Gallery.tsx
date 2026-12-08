"use client";

import { useEffect, useRef, useState } from "react";

type Photo = { image: string; imageAlt: string };

// Photo mosaic plus a full-screen viewer on the native <dialog>: it brings
// focus trapping, Escape to close and the backdrop for free. The viewer shows
// photos uncropped (object-fit: contain), so the portrait shots some
// apartments have work as well as the landscape ones.
export default function Gallery({ photos, name }: { photos: Photo[]; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const count = photos.length;

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (delta: number) => setIndex((i) => (i + delta + count) % count);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  });

  if (count === 0) return null;

  const tiles = photos.slice(0, 5);
  const current = photos[index];

  return (
    <>
      <div className={`gallery gallery--${Math.min(tiles.length, 5)}`}>
        {tiles.map((photo, i) => (
          <button
            key={photo.image}
            type="button"
            className="gallery__tile"
            onClick={() => open(i)}
            aria-label={`Open photo ${i + 1} of ${count}: ${photo.imageAlt}`}
          >
            <img
              src={photo.image}
              alt={photo.imageAlt}
              loading={i === 0 ? "eager" : "lazy"}
              className="gallery__img"
            />
          </button>
        ))}
        {count > 1 && (
          <button type="button" className="gallery__all" onClick={() => open(0)}>
            Show all {count} photos
          </button>
        )}
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={`Photos of ${name}`}
        onClick={(e) => {
          // A click on the backdrop (the dialog itself, not its contents) closes it.
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        }}
      >
        <div className="lightbox__bar">
          <span className="lightbox__count">
            {index + 1} / {count}
          </span>
          <button
            type="button"
            className="lightbox__close"
            onClick={() => dialog.current?.close()}
            aria-label="Close photos"
          >
            ×
          </button>
        </div>
        <figure className="lightbox__figure">
          <img src={current.image} alt={current.imageAlt} className="lightbox__img" />
          <figcaption className="lightbox__caption">{current.imageAlt}</figcaption>
        </figure>
        {count > 1 && (
          <>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={() => step(-1)}
              aria-label="Previous photo"
            >
              ‹
            </button>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={() => step(1)}
              aria-label="Next photo"
            >
              ›
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
