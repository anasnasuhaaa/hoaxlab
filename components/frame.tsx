import Image from "next/image";
import Link from "next/link";
import { Info, Presentation } from "lucide-react";
import mark from "@/app/icon.svg";

export function Header({ onPresent }: { onPresent?: () => void }) {
  return (
    <header className="mast">
      <div className="wrap flex items-center">
        <Link className="brand flex items-center" href="/">
          <Image src={mark} width={44} height={44} alt="" />
          Hoax<span>Lab</span>
        </Link>
        <nav className="flex items-center">
          <Link href="/" aria-current={onPresent ? "page" : undefined}>
            Simulasi
          </Link>
          <Link href="/about" aria-current={!onPresent ? "page" : undefined}>
            Tentang Proyek
          </Link>
        </nav>
        {onPresent && (
          <button
            className="action present"
            onClick={onPresent}
            aria-label="Mode Presentasi"
          >
            <Presentation size={21} />
            <span>Mode Presentasi</span>
          </button>
        )}
      </div>
    </header>
  );
}
export function Intro({ about = false }: { about?: boolean }) {
  return (
    <div className="intro flex items-center justify-between">
      <div>
        <h1>
          {about ? (
            <>
              Tentang <span>HoaxLab</span>
            </>
          ) : (
            <>
              Seberapa Cepat <span>Hoaks Menyebar?</span>
            </>
          )}
        </h1>
        <p>
          {about
            ? "Proyek Struktur Diskrit (KOM120I) · IPB University"
            : "Mulai dari satu pesan. Amati penyebarannya, hentikan penerusnya, dan lihat dampaknya."}
        </p>
      </div>
      <Image
        src="/images/message.svg"
        width={416}
        height={160}
        alt=""
        loading="eager"
      />
    </div>
  );
}
export function Disclosure() {
  return (
    <p className="disclosure flex items-center justify-center gap-2">
      <Info size={17} />
      Seluruh angka penyebaran dan intervensi merupakan hasil simulasi
      matematika, bukan data penyebaran aktual.
    </p>
  );
}
