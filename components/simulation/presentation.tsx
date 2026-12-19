import { useEffect } from "react";
import { ArrowLeft, ArrowRight, Maximize, X } from "lucide-react";
import type { Lab } from "./use-lab";

const titles = [
  "Satu Pesan, 31 Individu",
  "Hentikan P05",
  "Hentikan Lebih Dini",
  "Dua Cara Menelusuri Pohon",
  "Bagaimana Jika Percabangannya Bertambah?",
  "Empat Cara, Hasilnya Sama",
];
const hints = [
  "Setiap 30 menit, tiap pengirim menjangkau dua orang baru.",
  "P05 menerima pesan pukul 09.00, lalu memutus rantai di G2.",
  "P02 berhenti di G1. Bandingkan jumlah cabang yang terputus.",
  "Pilih BFS atau DFS. Urutan kunjungan bukan jadwal penyebaran.",
  "Bandingkan total jangkauan untuk empat nilai b.",
  "Periksa hasil model melalui empat perhitungan.",
];
export function PresentationBar({ lab }: { lab: Lab }) {
  const {
    state: { stage },
    present,
    toggle,
    seek,
    position,
  } = lab;
  function exit() {
    if (document.fullscreenElement) void document.exitFullscreen();
    present(null);
  }
  useEffect(() => {
    function handle(e: KeyboardEvent) {
      if (
        document.querySelector("dialog[open],.expanded") ||
        e.defaultPrevented ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey
      )
        return;
      if (e.key === "Escape") {
        exit();
        return;
      }
      if (
        stage > 3 ||
        (e.target instanceof Element &&
          e.target.closest(
            "button,a,input,select,textarea,[role=button],[contenteditable]",
          ))
      )
        return;
      if (e.key === " ") toggle();
      else if (e.key === "ArrowLeft") seek(position - 1);
      else if (e.key === "ArrowRight") seek(position + 1);
      else return;
      e.preventDefault();
    }
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  });
  return (
    <header className="stage">
      <div className="flex gap-3 items-center flex-wrap">
        <button
          aria-label="Tahap sebelumnya"
          disabled={stage === 0}
          onClick={() => present(stage - 1)}
        >
          <ArrowLeft />
        </button>
        Tahap {stage + 1} / {titles.length}
        <button
          aria-label="Tahap berikutnya"
          disabled={stage === titles.length - 1}
          onClick={() => present(stage + 1)}
        >
          <ArrowRight />
        </button>
        <button
          className="ml-auto"
          aria-label="Layar penuh"
          onClick={() => {
            if (document.fullscreenElement) void document.exitFullscreen();
            else
              void document.documentElement
                .requestFullscreen?.()
                .catch(() => {});
          }}
        >
          <Maximize />
        </button>
        <button onClick={exit}>
          <X />
          Keluar
        </button>
      </div>
      <h1>{titles[stage]}</h1>
      <p>{hints[stage]}</p>
    </header>
  );
}
