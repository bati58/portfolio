"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X, ArrowLeft, ArrowRight, ZoomIn, Maximize2 } from "lucide-react";
import type { GalleryImage } from "@/lib/projects";

export function ProjectGallery({
  images,
  mobile,
}: {
  images: GalleryImage[];
  mobile: boolean;
}) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const image = images[index];
  const tall = image.src.startsWith("/smile-speciality/");
  const [zoomed, setZoomed] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  function move(delta: number) {
    setZoomed(false);
    setIndex((i) => (i + delta + images.length) % images.length);
  }
  useEffect(() => {
    viewport.current?.scrollTo(0, 0);
  }, [index, zoomed]);

  const controls = (
    <div className="gallery-controls">
      <button
        className="icon-button"
        type="button"
        aria-label="Previous screenshot"
        onClick={() => move(-1)}
      >
        <ArrowLeft size={18} />
      </button>
      <span>
        {index + 1} / {images.length}
      </span>
      <button
        className="icon-button"
        type="button"
        aria-label="Next screenshot"
        onClick={() => move(1)}
      >
        <ArrowRight size={18} />
      </button>
    </div>
  );
  return (
    <div
      className="gallery"
      onKeyDown={(event) => {
        if (zoomed) return;
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}
    >
      <button
        type="button"
        className={"stage" + (mobile ? " phone" : "")}
        style={{ aspectRatio: image.aspectRatio }}
        data-portrait={image.portrait}
        aria-label={"Enlarge " + image.alt}
        onClick={() => dialog.current?.showModal()}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={
            mobile || image.portrait ? "360px" : "(max-width: 980px) 100vw, 940px"
          }
          priority={index === 0}
          style={{
            objectFit: mobile || !tall ? "contain" : "cover",
            objectPosition: tall ? "top" : "center",
          }}
        />
        <span>
          <ZoomIn size={19} />
        </span>
      </button>
      <div className="gallery-caption">
        <p aria-live="polite">{image.caption}</p>
        {controls}
      </div>
      <div className="thumbnails">
        {images.map((item, i) => (
          <button
            type="button"
            key={item.src}
            aria-label={"Show " + item.alt}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <Image src={item.src} alt="" fill sizes="120px" />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Project screenshots"
        onClose={() => setZoomed(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="viewer-inner">
          <div className="viewer-header">
            {controls}
            <button
              type="button"
              className="icon-button"
              aria-label={zoomed ? "Fit to screen" : "Zoom to full size"}
              aria-pressed={zoomed}
              onClick={() => setZoomed(!zoomed)}
            >
              <Maximize2 size={17} />
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label="Close preview"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <div
            className={"zoom-viewport" + (zoomed ? " full" : "")}
            ref={viewport}
            tabIndex={zoomed ? 0 : -1}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={1600}
              height={900}
              unoptimized
              onClick={() => setZoomed(!zoomed)}
            />
          </div>
          <p aria-live="polite">{image.caption}</p>
        </div>
      </dialog>
    </div>
  );
}
