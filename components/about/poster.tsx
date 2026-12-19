"use client";
import Image from "next/image";
import { Download, Minus, Plus, X, ZoomIn } from "lucide-react";
import { useState, useRef } from "react";
const src = "/images/infografis-strukdis.png";
const poster = (
  <Image
    unoptimized
    width={4210}
    height={5955}
    src={src}
    alt="Infografis Hoaks Subsidi Pemerintah. Pohon penyebaran, rumus, dan perbandingan tiga skenario intervensi."
  />
);
export function Poster() {
  const ref = useRef<HTMLDialogElement>(null);
  const [zoom, set] = useState(1);
  return (
    <figure>
      <button
        className="preview"
        onClick={() => {
          set(1);
          ref.current?.showModal();
        }}
      >
        {poster}
        <span className="action">
          <ZoomIn />
          Perbesar infografis
        </span>
      </button>
      <a href={src} download>
        <Download size={17} />
        Unduh infografis asli
      </a>
      <dialog className="poster" aria-label="Infografis lengkap" ref={ref}>
        <div className="flex items-center justify-center gap-4">
          <button
            disabled={zoom === 1}
            aria-label="Perkecil"
            onClick={() => set(zoom - 1)}
          >
            <Minus />
          </button>
          {zoom}×
          <button
            disabled={zoom === 6}
            aria-label="Perbesar"
            onClick={() => set(zoom + 1)}
          >
            <Plus />
          </button>
          <button aria-label="Tutup" onClick={() => ref.current?.close()}>
            <X />
          </button>
        </div>
        <div className="overflow-auto">
          <div style={{ width: zoom * 100 + "%" }}>{poster}</div>
        </div>
      </dialog>
    </figure>
  );
}
