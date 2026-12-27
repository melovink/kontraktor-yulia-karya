"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./icon";
import type { PhotoEntry } from "./site-content";
import { StockPhoto } from "./stock-photo";

export function PhotoGrid({ items, variant }: { items: PhotoEntry[]; variant: "portfolio" | "gallery" }) {
  const [selected, setSelected] = useState<PhotoEntry | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
  }, [selected]);

  return (
    <>
      <div className={variant === "portfolio" ? "project-grid" : "gallery-grid"}>
        {items.map((entry) => (
          <article key={entry.title} className="photo-card">
            <div className="stock-photo-frame"><StockPhoto photo={entry.photo} /></div>
            <div className="photo-card-info">
              {entry.category && <p className="project-category">{entry.category}</p>}
              <h3>
                <button
                  type="button"
                  className="photo-card-trigger"
                  aria-haspopup="dialog"
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setSelected(entry);
                  }}
                >
                  {entry.title}
                  <span className="photo-card-arrow"><Icon name="arrow-up-right" size={19} /></span>
                </button>
              </h3>
              {entry.location && <p className="project-location"><Icon name="map-pin" size={15} /> {entry.location}</p>}
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="photo-dialog"
        aria-labelledby={selected ? titleId : undefined}
        aria-describedby={selected ? descriptionId : undefined}
        onClose={() => {
          setSelected(null);
          triggerRef.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {selected && (
          <div className="photo-dialog-content">
            <div className="photo-dialog-header">
              <div>
                <h2 id={titleId}>{selected.title}</h2>
                {selected.location && <p className="project-location"><Icon name="map-pin" size={15} /> {selected.location}</p>}
              </div>
              <form method="dialog">
                <button type="submit" className="photo-dialog-close" aria-label="Tutup detail">
                  <Icon name="x" size={22} />
                </button>
              </form>
            </div>
            <div className="stock-photo-frame photo-dialog-image"><StockPhoto photo={selected.photo} /></div>
            <div className="photo-dialog-details">
              <p id={descriptionId}>{selected.description}</p>
              <a className="text-link" href={selected.photo.source} target="_blank" rel="noreferrer">
                Sumber foto ilustrasi <Icon name="arrow-up-right" size={16} />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
