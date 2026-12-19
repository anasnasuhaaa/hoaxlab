import { useState } from "react";
import { BadgeCheck, ChartNoAxesCombined, TriangleAlert } from "lucide-react";
import {
  baseline,
  decimal,
  factors,
  person,
  presets,
  scenarios,
  simulate,
  total,
  type Model,
} from "@/lib/simulation/model";
import { validate } from "@/lib/simulation/traversal";

const official = scenarios.map((s) => simulate(baseline, presets[s].target));

function Bar({
  value,
  max,
  label,
}: {
  value: number;
  max: number;
  label: string;
}) {
  return (
    <span className="bar" title={label}>
      <i style={{ width: (value * 100) / max + "%" }} />
    </span>
  );
}

export function Growth({ model }: { model: Model }) {
  const {
    rows,
    reach,
    params: { b, n, minutes },
    target,
  } = model;
  const stop = target ? model.nodes[target - 1].generation : null;
  return (
    <section className="analysis">
      <div>
        <h2>
          <ChartNoAxesCombined />
          Pertumbuhan per generasi
        </h2>
        <p>
          Proyeksi selama {minutes * n} menit. G0 adalah pengirim awal. Jumlah
          kumulatif mencakup pengirim dan {reach - 1} penerima baru.
        </p>
        <table>
          <thead>
            <tr>
              <th>Gen.</th>
              <th>WIB</th>
              <th>Individu</th>
              <th>Kumulatif</th>
              <th>Orang/menit</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ g, time, count, cumulative, rate }) => (
              <tr key={g}>
                <th>G{g}</th>
                <td>{time}</td>
                <td>
                  <Bar
                    value={count}
                    max={reach}
                    label={count + " individu di G" + g}
                  />
                  {count}
                </td>
                <td>
                  <Bar
                    value={cumulative}
                    max={reach}
                    label={cumulative + " orang hingga G" + g}
                  />
                  {cumulative}
                </td>
                <td>{rate === null ? "—" : decimal(rate, 3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <h2>Perbandingan skenario resmi</h2>
        <p>
          Setiap skenario mulai dari model yang sama, dengan b = {baseline.b}, n
          = {baseline.n} dan Δt = {baseline.minutes} menit.
        </p>
        <table>
          <thead>
            <tr>
              <th>Skenario</th>
              <th>Jangkauan</th>
              <th>Dicegah</th>
              <th>Turun</th>
            </tr>
          </thead>
          <tbody>
            {official.map(({ target, reach, prevented, reduction }, i) => (
              <tr key={i}>
                <th>
                  {scenarios[i]} · {target ? person(target) : "Tanpa"}
                </th>
                <td>
                  <Bar
                    value={reach}
                    max={official[0].reach}
                    label={reach + " orang"}
                  />
                  {reach}
                </td>
                <td>{prevented}</td>
                <td>{decimal(reduction)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details>
        <summary>Bagaimana menghitung penyebarannya?</summary>
        <p>
          Pohon lengkap memiliki {model.nodes.length} simpul,{" "}
          {model.nodes.length - 1} sisi, {total(b, n - 1)} simpul dalam dan{" "}
          {b ** n} daun. Tingginya {n}, dengan {n + 1} tingkat dari G0 hingga G
          {n}.
        </p>
        <p>
          Tanpa intervensi, setiap orang meneruskan pesan kepada b penerima
          unik. Dari a₀ = 1, rekurensi aₙ = b × aₙ₋₁ memberi aₙ = bⁿ. Di G{n}{" "}
          ada {b}
          <sup>{n}</sup> = {b ** n} individu.
        </p>
        <p>
          Jangkauan tanpa intervensi adalah jumlah semua generasi.{" "}
          {b === 1 ? (
            <>Sₙ = n + 1 = {n + 1}</>
          ) : (
            <>
              Sₙ = (bⁿ⁺¹ − 1) / (b − 1) = ({b}
              <sup>{n + 1}</sup> − 1) / ({b} − 1) = {total(b, n)}
            </>
          )}{" "}
          orang.
        </p>
        <p>
          Jika r penerima berhenti di Gk, maka aₖ₊₁ = b(aₖ − r). Generasi
          berikutnya kembali mengikuti rekurensi biasa.{" "}
          {stop !== null && (
            <>
              Untuk {person(target!)}, a di G{stop + 1} = {b} × (
              {rows[stop].count} − 1) = {rows[stop + 1].count}.{" "}
            </>
          )}
          Pengurangan jangkauan = ({model.nodes.length} − {reach}) /{" "}
          {model.nodes.length} × 100% = {decimal(model.reduction)}%.
        </p>
        <p>
          Mulai G1, laju penerimaan vₙ = aₙ / Δt. Di G{n}, {rows[n].count} /{" "}
          {minutes} = {decimal(rows[n].rate!, 3)} orang per menit.
        </p>
        <h3>Bukti induksi tanpa intervensi</h3>
        <ol className="list-decimal pl-6">
          <li>Basis dimulai dari a₀ = 1 = b⁰.</li>
          <li>Andaikan aₖ = bᵏ.</li>
          <li>Maka aₖ₊₁ = b × aₖ = b × bᵏ = bᵏ⁺¹.</li>
          <li>Jadi aₙ = bⁿ berlaku untuk setiap bilangan bulat n ≥ 0.</li>
        </ol>
      </details>
    </section>
  );
}

export function Sensitivity({ model }: { model: Model }) {
  const { n, minutes } = model.params;
  const [factor, choose] = useState(model.params.b);
  const values = factors.map((b) => total(b, n));
  const max = values[3];
  const ratio = max / values[1];
  return (
    <section className="study panel">
      <h2>Pengaruh percabangan</h2>
      <p>
        Uji{" "}
        {n === baseline.n && minutes === baseline.minutes ? "resmi" : "kustom"}{" "}
        tanpa intervensi · {n} generasi dalam {n * minutes} menit. Pilih batang
        untuk melihat perhitungannya.
      </p>
      <div className="bars">
        {factors.map((b, i) => (
          <button aria-pressed={factor === b} onClick={() => choose(b)} key={b}>
            b = {b}
            <Bar label={values[i] + " orang"} max={max} value={values[i]} />
            <b>{values[i]}</b>
          </button>
        ))}
      </div>
      <p>
        <b>Jangkauan untuk b = {factor}</b> ·{" "}
        {Array.from({ length: n + 1 }, (_, i) => factor ** i).join(" + ")} ={" "}
        {total(factor, n)} orang.
      </p>
      <div className="impact">
        Dari b = 2 ke b = 4, jangkauan naik dari {values[1]} menjadi {max}{" "}
        orang,{" "}
        {Number.isInteger(ratio)
          ? "tepat " + ratio
          : "sekitar " + decimal(ratio)}{" "}
        kali lipat.
      </div>
    </section>
  );
}

export function Validation({ model }: { model: Model }) {
  const results = [...official, model].map(validate);
  const valid = results.every((r) => r.valid);
  return (
    <section className="study panel">
      <h2>
        {valid ? <BadgeCheck /> : <TriangleAlert />}
        {valid ? "Empat metode, hasilnya sama" : "Hasil perhitungan berbeda"}
      </h2>
      <p>
        Jumlah individu terjangkau pada skenario resmi A, B, C dan model aktif,
        termasuk pengirim awal.
      </p>
      <table>
        <thead>
          <tr>
            <th>Metode</th>
            <th>A</th>
            <th>B</th>
            <th>C</th>
            <th>Aktif</th>
          </tr>
        </thead>
        <tbody>
          {["Rekurensi", "Simpul terjangkau", "BFS", "DFS"].map((name, i) => (
            <tr key={name}>
              <th>{name}</th>
              {results.map(({ values, valid }, j) => (
                <td key={j} className={valid ? "" : "error"}>
                  {values[i]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Rekurensi menjumlahkan ukuran tiap generasi. Pohon menghitung simpul
        yang terjangkau. BFS dan DFS menghitung kunjungan dengan urutan berbeda.
      </p>
      <div className="impact">
        Dalam model ini, semakin dini pesan dihentikan, semakin banyak
        penerimaan yang bisa dicegah.
      </div>
    </section>
  );
}
