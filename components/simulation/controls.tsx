import {
  Check,
  ChevronDown,
  Gauge,
  Layers,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Users,
  UserPlus,
  Radio,
  GitFork,
  Timer,
} from "lucide-react";
import {
  decimal,
  person,
  presets,
  scenarios,
  type Parameters,
} from "@/lib/simulation/model";
import { speeds } from "@/lib/simulation/session";
import type { Lab } from "./use-lab";

const sliders = [
  ["b", "Percabangan (b)", 1, 4],
  ["n", "Generasi (n)", 1, 4],
  ["minutes", "Interval (Δt)", 10, 60],
] as const;

export function Settings({ lab }: { lab: Lab }) {
  const { state, experiment, preset, reset } = lab;
  const { params, scenario, target } = state;
  function change(k: keyof Parameters, value: number) {
    const next = { ...params, [k]: value };
    experiment(next, k === "minutes" ? target : null);
  }
  return (
    <aside className="panel settings">
      <h2>
        <Layers />
        Skenario
      </h2>
      <div className="choices">
        {scenarios.map((k) => (
          <button
            key={k}
            aria-pressed={scenario === k}
            onClick={() => preset(k)}
          >
            <b>{k}</b>
            {presets[k].name}
            <i>{k === scenario && <Check size={14} strokeWidth={4} />}</i>
          </button>
        ))}
      </div>
      {scenario === "Kustom" && (
        <p className="custom">
          Eksperimen kustom{target && " · " + person(target)}
        </p>
      )}
      <div className="divider" />
      <div className="flex items-center justify-between">
        <h2>
          <SlidersHorizontal />
          Parameter
        </h2>
        <button
          className="reset"
          aria-label="Reset ke Model Awal"
          title="Reset ke Model Awal"
          onClick={reset}
        >
          <RotateCcw size={18} />
          Reset
        </button>
      </div>
      {sliders.map(([k, name, min, max]) => (
        <label key={k} className="slider">
          <span>
            {name}
            <output>
              {params[k]}
              {k === "minutes" && " menit"}
            </output>
          </span>
          <input
            type="range"
            aria-label={name}
            min={min}
            max={max}
            value={params[k]}
            onChange={(e) => change(k, e.target.valueAsNumber)}
            style={{
              backgroundSize:
                ((params[k] - min) * 100) / (max - min) + "% 100%",
            }}
          />
        </label>
      ))}
    </aside>
  );
}

export function Playback({ lab }: { lab: Lab }) {
  const {
    walking,
    position,
    limit,
    playing,
    seek,
    toggle,
    changeSpeed,
    state,
  } = lab;
  const unit = walking ? "Langkah" : "Generasi";
  return (
    <div className="playback flex items-center">
      <button
        aria-label="Ulangi Simulasi"
        title="Ulangi Simulasi"
        onClick={() => seek(0)}
      >
        <RotateCcw />
      </button>
      <button
        className="skip"
        aria-label={unit + " sebelumnya"}
        title={unit + " sebelumnya"}
        disabled={!position}
        onClick={() => seek(position - 1)}
      >
        <SkipBack fill="currentColor" />
      </button>
      <button
        className="play"
        aria-label={playing ? "Jeda" : "Putar"}
        title={playing ? "Jeda" : "Putar"}
        onClick={toggle}
      >
        {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
      </button>
      <button
        className="skip"
        aria-label={unit + " berikutnya"}
        title={unit + " berikutnya"}
        disabled={position === limit}
        onClick={() => seek(position + 1)}
      >
        <SkipForward fill="currentColor" />
      </button>
      <div className="timeline">
        <input
          aria-label={unit + " aktif"}
          type="range"
          min={0}
          max={limit}
          value={position}
          onChange={(e) => seek(+e.target.value)}
          style={{ backgroundSize: (position / limit) * 100 + "% 100%" }}
        />
        {walking ? (
          <strong>
            {position} / {limit} simpul
          </strong>
        ) : (
          <div>
            {lab.model.rows.map(({ g }) => (
              <button
                key={g}
                aria-current={g === position ? "step" : undefined}
                onClick={() => seek(g)}
              >
                G{g}
              </button>
            ))}
          </div>
        )}
      </div>
      <label className="speed">
        <select
          aria-label="Kecepatan animasi"
          value={state.speed}
          onChange={(e) => changeSpeed(+e.target.value)}
        >
          {speeds.map((s) => (
            <option key={s} value={s}>
              {String(s).replace(".", ",")}×
            </option>
          ))}
        </select>
        <ChevronDown size={17} />
      </label>
    </div>
  );
}

export function Stats({ lab }: { lab: Lab }) {
  const { model, state, experiment, presenting } = lab;
  const { reach, reduction, prevented, target, params } = model;
  const row = model.rows[state.generation];
  const stats = [
    { Icon: UserPlus, name: "Individu G" + row.g, value: row.count },
    { Icon: Users, name: "Total terjangkau", value: row.cumulative },
    {
      Icon: Gauge,
      name: "Orang/menit",
      value: row.rate === null ? "—" : decimal(row.rate, 3),
    },
    { Icon: Radio, name: "Proyeksi akhir", value: reach },
    { Icon: ShieldCheck, name: "Proyeksi dicegah", value: prevented },
  ];
  return (
    <>
      <div className="stats" aria-live="polite">
        {stats.map(({ Icon, name, value }) => (
          <div key={name}>
            <i>
              <Icon />
            </i>
            <div>
              {name}
              <b>{value}</b>
            </div>
          </div>
        ))}
      </div>
      {target && (
        <div className="impact flex items-center flex-wrap gap-4" key={target}>
          <strong>
            {model.nodes.length} → {reach}
          </strong>
          <div className="flex-1">
            {person(target)} berhenti meneruskan pesan di G
            {model.nodes[target - 1].generation}.{" "}
            <b>{prevented} penerimaan dicegah.</b>
          </div>
          <strong>↓ {decimal(reduction)}%</strong>
          {!presenting && (
            <button onClick={() => experiment(params)}>Cabut Intervensi</button>
          )}
        </div>
      )}
    </>
  );
}

export function WalkControls({ lab }: { lab: Lab }) {
  const {
    state: { algorithm, step },
    update,
    traversal: { order, frames },
  } = lab;
  const bfs = algorithm === "BFS";
  return (
    <section className="panel walk">
      <div className="flex gap-2">
        {(["BFS", "DFS"] as const).map((a) => (
          <button
            key={a}
            className="action flex-1"
            aria-pressed={a === algorithm}
            onClick={() => update({ algorithm: a, step: 0 })}
          >
            {a}
          </button>
        ))}
      </div>
      <p>
        {bfs
          ? "BFS menelusuri pohon generasi demi generasi menggunakan antrean."
          : "DFS menelusuri satu cabang hingga mencapai daun, kemudian kembali ke cabang lainnya. Urutan DFS berbeda dari waktu pengiriman."}
      </p>
      <h3>
        <GitFork />
        {bfs ? "Antrean · depan dulu" : "Tumpukan · atas dulu"}
      </h3>
      <div className="sequence">
        {frames[step].map(person).join(" → ") || "Kosong"}
      </div>
      <h3>
        <Timer />
        Urutan kunjungan
      </h3>
      <div className="sequence">
        {order.map((id, i) => (
          <button
            key={id}
            className={i < step ? "done" : ""}
            aria-current={i === step - 1 ? "step" : undefined}
            onClick={() => lab.seek(i + 1)}
          >
            {person(id)}
          </button>
        ))}
      </div>
    </section>
  );
}
