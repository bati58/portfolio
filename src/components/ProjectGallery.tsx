"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import type { GalleryImage } from "@/lib/projects";

export function ProjectGallery({ images }: { images: GalleryImage[] }) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedImage && !dialog.open) {
      dialog.showModal();
    } else if (!selectedImage && dialog.open) {
      dialog.close();
    }
  }, [selectedImage]);

  return (
    <>
      <div className="detail-gallery">
        {images.map((image) => (
          <figure key={image.src}>
            <button
              type="button"
              className="detail-image"
              style={image.aspectRatio ? { aspectRatio: image.aspectRatio, height: "auto" } : undefined}
              onClick={() => setSelectedImage(image)}
              aria-label={`View full-size image: ${image.alt}`}
            >
              <Image
                src={image.src}
                alt=""
                fill
                style={{ objectPosition: image.objectPosition }}
                sizes="(max-width: 800px) 100vw, 50vw"
              />
              <span className="detail-image-zoom" aria-hidden="true">
                <ZoomIn size={20} />
              </span>
            </button>
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        className="image-lightbox"
        aria-label={selectedImage ? `Image preview: ${selectedImage.alt}` : "Image preview"}
        onClose={() => setSelectedImage(null)}
        onCancel={() => setSelectedImage(null)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            dialogRef.current?.close();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
      >
        <button
          type="button"
          className="icon-button lightbox-close"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close image preview"
        >
          <X size={20} />
        </button>
        {selectedImage && (
          <figure className="image-lightbox-figure">
            <div className="image-lightbox-image">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                sizes="96vw"
              />
            </div>
            <figcaption>{selectedImage.caption}</figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
