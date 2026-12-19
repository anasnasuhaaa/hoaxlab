import { Disclosure, Header, Intro } from "@/components/frame";
import { Poster } from "@/components/about/poster";
export const metadata = { title: "Tentang Proyek | HoaxLab" };
export default function About() {
  return (
    <>
      <Header />
      <main className="wrap about">
        <Intro about />
        <div className="editorial">
          <article>
            <h2>Hoaks subsidi pemerintah</h2>
            <p>
              Pada 6 Agustus 2026, sebuah unggahan Facebook menawarkan tautan
              klaim bantuan subsidi pemerintah. Pada 16 Agustus 2026, MAFINDO
              menjelaskan bahwa tautan tersebut palsu dan berpotensi mencuri
              data pribadi.
            </p>
            <p>
              Kasus PBL02-06 ini menjadi titik awal proyek{" "}
              <b>Analisis Kecepatan Penyebaran Hoaks dan Dampak Intervensi</b>.
              Jika satu orang memutus rantai pesan, berapa orang yang terhindar
              dari hoaks?
            </p>
            <h2>Dari satu pesan ke pohon</h2>
            <p>
              Kami memodelkan pengirim sebagai akar pohon dan tiap penerima
              sebagai simpul anak. Relasi rekurensi menghitung penerima per
              generasi. Induksi matematika membuktikan rumus pertumbuhan tanpa
              intervensi, lalu pencacahan memberi jangkauan total.
            </p>
            <p>
              BFS menjelajahi pohon per tingkat, sedangkan DFS mengikuti satu
              cabang sampai ujung. Keduanya dapat memeriksa jumlah simpul yang
              masih terjangkau saat penerusan dihentikan.
            </p>
            <h3>Batasan model</h3>
            <p>
              Setiap penerima dianggap unik. Jumlah cabang dan interval
              pengiriman tetap. Jaringan nyata dapat memiliki jalur yang
              bertumpang tindih, waktu kirim yang berbeda, dan penerimaan
              berulang. Kami tidak menggunakan riwayat penerusan Facebook atau
              WhatsApp.
            </p>
            <h2>Kelompok 18 — Paralel 2</h2>
            <p>
              Program Studi Ilmu Komputer — IPB University
              <br />
              Mata kuliah Struktur Diskrit (KOM120I)
              <br />
              Dosen pengampu Lailan Sahrina Hasibuan, S.Kom., M.Kom.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>NIM</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Naila Anandini Yusuf</td>
                  <td>M0403251101</td>
                </tr>
                <tr>
                  <td>Anas Nasuha</td>
                  <td>M0403251114</td>
                </tr>
                <tr>
                  <td>Nurjihan Rihhadatul Aisya</td>
                  <td>M0403251081</td>
                </tr>
              </tbody>
            </table>
          </article>
          <Poster />
        </div>
        <h2>Referensi</h2>
        <ul className="list-disc pl-6">
          <li>
            <a href="https://docs.google.com/document/d/1S-ayibGRY22i6VmJztt0ZbZtX1D6gFkeV5nN26rfDwI/edit">
              Laporan akademik Kelompok 18 · PBL02-06
            </a>
          </li>
          <li>
            <a href="https://turnbackhoax.id/articles/36157-penipuan-tautan-klaim-bantuan-subsidi-pemerintah-2026">
              MAFINDO (2026). [PENIPUAN] Tautan Klaim “Bantuan Subsidi
              Pemerintah” 2026.
            </a>
          </li>
          <li>
            <a href="https://doi.org/10.1126/science.aap9559">
              Vosoughi, Roy &amp; Aral (2018). The spread of true and false news
              online.
            </a>
          </li>
          <li>
            Rosen, K. H. (2019). Discrete Mathematics and Its Applications,
            edisi ke-8.
          </li>
        </ul>
        <Disclosure />
      </main>
    </>
  );
}
