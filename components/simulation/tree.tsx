import { useMemo, useEffect, useRef, useState } from "react";
import {
  Clock3,
  Focus,
  Maximize,
  Minimize,
  Minus,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import {
  decimal,
  eligible,
  person,
  total,
  type Vertex,
} from "@/lib/simulation/model";
import { Playback } from "./controls";
import type { Lab } from "./use-lab";

type View = { scale: number; x: number; y: number };
// Keep adjacent generations in view even when a wide row needs 50× horizontal zoom.
const vertical = (scale: number) => Math.min(1.3, scale);
const fit = { scale: 1, x: 0, y: 0 };

export function Tree({ lab }: { lab: Lab }) {
  const {
    state,
    model,
    selected,
    select,
    play,
    walking,
    traversal,
    presenting,
  } = lab;
  const { params, generation, step, times } = state;
  const [view, move] = useState(fit);
  const [large, expand] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; view: View } | null>(null);
  const moved = useRef(false);
  const [size, resize] = useState({ w: 900, h: 320 });
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      if (w && h) {
        resize({ w, h });
        move(fit);
      }
    });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!large) return;
    function close(e: KeyboardEvent) {
      if (e.key === "Escape" && !document.querySelector("dialog[open]"))
        expand(false);
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [large]);

  const gutter = size.w < 570 ? 51 : 77;
  const width = size.w - gutter - 12;
  const bottom = params.b ** params.n;
  const pitch = width / bottom;
  const normal = presenting || large ? 1.2 : 1;
  const rowHeight = (size.h - 56 * normal) / params.n;
  const points = useMemo(
    () =>
      model.levels.flatMap((level, g) =>
        level.map((node, i) => ({
          x: ((i + 0.5) * width) / level.length,
          y: 28 * normal + g * rowHeight,
          w: Math.min(
            (width / level.length) * 0.89,
            (g === 0 ? 76 : g === params.n ? 54 : 63) * normal,
          ),
        })),
      ),
    [model.levels, normal, width, rowHeight, params.n],
  );
  const current = walking ? traversal.order[step - 1] : null;
  const visited = new Set(walking ? traversal.order.slice(0, step) : []);
  function constrain(v: View) {
    return {
      ...v,
      x: Math.max(width * (1 - v.scale), Math.min(0, v.x)),
      y: Math.max(size.h * (1 - vertical(v.scale)), Math.min(0, v.y)),
    };
  }
  function zoom(factor: number, x = width / 2, y = size.h / 2) {
    const scale = Math.min(
      Math.max(4, 76 / pitch),
      Math.max(1, view.scale * factor),
    );
    move(
      constrain({
        scale,
        x: x - ((x - view.x) * scale) / view.scale,
        y: y - ((y - view.y) * vertical(scale)) / vertical(view.scale),
      }),
    );
  }
  function focus(g: number) {
    const scale = Math.max(
      1,
      Math.min(76 / pitch, (62 * model.levels[g].length) / width),
    );
    move(
      constrain({
        scale,
        x: (width * (1 - scale)) / 2,
        y: size.h / 2 - (28 * normal + g * rowHeight) * vertical(scale),
      }),
    );
  }
  function inspect(id: number) {
    play(false);
    select(id);
  }
  function nodeView(node: Vertex) {
    const { id, stopped, reached, generation: g } = node;
    const { x, y, w } = points[id - 1];
    const pending = !walking && g > generation;
    const active = walking ? id === current : g === generation && g > 0;
    const status = !reached
      ? "blocked"
      : stopped
        ? "stopped"
        : id === 1
          ? "root"
          : walking
            ? visited.has(id)
              ? "visited"
              : "waiting"
            : pending
              ? "pending"
              : active
                ? "receiving"
                : "reached";
    const small = w * view.scale < 30;
    const displayW = Math.min(w * view.scale, (id === 1 ? 76 : 66) * normal);
    const h = small
      ? Math.min(16, displayW)
      : Math.min(38 * normal, rowHeight * 0.68 * view.scale, displayW * 0.72);
    const font = Math.min(
      16 * normal,
      displayW / (id > 99 ? 3.45 : 2.85),
      h * 0.57,
    );
    const label = !reached
      ? "Dicegah"
      : (stopped ? "Intervensi · " : id === 1 ? "Pengirim awal · " : "") +
        (walking
          ? active
            ? "Sedang dikunjungi"
            : visited.has(id)
              ? "Dikunjungi"
              : "Belum dikunjungi"
          : pending
            ? "Menunggu"
            : active
              ? "Menerima"
              : "Terjangkau");
    return (
      <g
        key={id}
        className={`vertex ${status} ${active && reached ? "active" : ""}`}
        transform={`translate(${x * view.scale + view.x} ${y * vertical(view.scale) + view.y})`}
        role="button"
        tabIndex={0}
        aria-label={person(id) + " · " + label}
        onClick={() => {
          if (!moved.current) inspect(id);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inspect(id);
          }
        }}
        onFocus={(e) => {
          if (!e.currentTarget.matches(":focus-visible")) return;
          const scale = Math.max(view.scale, 48 / w);
          if (
            scale !== view.scale ||
            x * scale + view.x < 20 ||
            x * scale + view.x > width - 20 ||
            y * vertical(scale) + view.y < 18 ||
            y * vertical(scale) + view.y > size.h - 18
          )
            move(
              constrain({
                scale,
                x: width / 2 - x * scale,
                y: size.h / 2 - y * vertical(scale),
              }),
            );
        }}
      >
        <title>{person(id) + " · " + label + " · G" + g}</title>
        <g className="face">
          <rect
            width={small ? h : displayW}
            height={h}
            x={-(small ? h : displayW) / 2}
            y={-h / 2}
            rx={small ? h / 2 : Math.min(12, h * 0.34)}
            strokeWidth={small ? 0.5 : 2}
          />
          {!small && (
            <text
              dominantBaseline="central"
              textAnchor="middle"
              fontSize={font}
            >
              {person(id)}
            </text>
          )}
          {stopped && !small && (
            <path
              d="M-5 0h10"
              stroke="white"
              strokeWidth="3"
              transform={`translate(0 ${-h / 2})`}
            />
          )}
        </g>
      </g>
    );
  }
  const graph = (
    <div
      className={`graph ${large ? "expanded" : ""} ${walking ? "walking" : ""} ${lab.playing ? "running" : ""}`}
    >
      <div className="tools flex items-center justify-between">
        <div className="moment flex items-center gap-2">
          {walking ? (
            <>
              {state.algorithm} · {step} / {model.reach}{" "}
              {current && " · " + person(current)}
            </>
          ) : (
            <>
              <Clock3 size={19} />
              {model.rows[generation].time} WIB <i /> Generasi {generation} /{" "}
              {params.n}
            </>
          )}
        </div>
        {model.target && !walking && (
          <strong key={model.target} className="effect">
            {model.nodes.length} → {model.reach} · ↓ {decimal(model.reduction)}%
          </strong>
        )}
        <div className="tree-actions flex items-center">
          {large && <Playback lab={lab} />}
          <div className="zoom flex items-center">
            <button
              aria-label="Perkecil"
              title="Perkecil"
              onClick={() => zoom(0.72)}
            >
              <Minus />
            </button>
            <button
              aria-label="Perbesar"
              title="Perbesar"
              onClick={() => zoom(1.4)}
            >
              <Plus />
            </button>
            <button
              aria-label="Paskan pohon"
              title="Paskan pohon dan atur ulang tampilan"
              onClick={() => move(fit)}
            >
              <Focus />
            </button>
            <button
              aria-label={large ? "Tutup layar penuh" : "Perluas pohon"}
              title={large ? "Tutup" : "Perluas pohon"}
              onClick={() => expand(!large)}
            >
              {large ? <Minimize /> : <Maximize />}
            </button>
          </div>
        </div>
      </div>
      <div ref={box} className="plot">
        {model.rows.map(({ time, g }) => (
          <button
            className={
              "row-label " + (!walking && generation === g ? "now" : "")
            }
            key={g}
            aria-label={"Fokus G" + g}
            style={{
              top:
                (28 * normal + rowHeight * g) * vertical(view.scale) + view.y,
              width: gutter,
            }}
            title={"Fokus G" + g}
            onClick={() => focus(g)}
          >
            G{g}
            {times && <small>{time}</small>}
          </button>
        ))}
        <svg
          width={width}
          height={size.h}
          style={{
            marginLeft: gutter,
            touchAction: view.scale > 1 ? "none" : undefined,
          }}
          aria-label="Pohon penyebaran pesan"
          onWheel={(e) => {
            if (e.ctrlKey || e.metaKey) {
              const rect = e.currentTarget.getBoundingClientRect();
              zoom(
                e.deltaY < 0 ? 1.15 : 0.87,
                e.clientX - rect.left,
                e.clientY - rect.top,
              );
            }
          }}
          onPointerDown={(e) => {
            moved.current = false;
            drag.current = { x: e.clientX, y: e.clientY, view };
          }}
          onPointerMove={(e) => {
            const start = drag.current;
            if (!start) return;
            const dx = e.clientX - start.x,
              dy = e.clientY - start.y;
            if (Math.abs(dx) + Math.abs(dy) > 5) {
              moved.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              move(
                constrain({
                  ...start.view,
                  x: start.view.x + dx,
                  y: start.view.y + dy,
                }),
              );
            }
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
          onPointerLeave={() => (drag.current = null)}
        >
          <g
            transform={`translate(${view.x} ${view.y}) scale(${view.scale} ${vertical(view.scale)})`}
          >
            {model.nodes
              .slice(1)
              .map(({ id, parent, generation: g, reached }) => {
                const a = points[parent! - 1],
                  b = points[id - 1];
                const middle = (a.y + b.y) / 2;
                const r =
                  Math.min(13, Math.abs(a.x - b.x) / 2, rowHeight / 5) *
                  Math.sign(b.x - a.x);
                const d = `M${a.x} ${a.y} V${middle - Math.abs(r)} Q${a.x} ${middle} ${a.x + r} ${middle} H${b.x - r} Q${b.x} ${middle} ${b.x} ${middle + Math.abs(r)} V${b.y}`;
                const sending = !walking && reached && generation === g;
                return (
                  <g key={id}>
                    <path
                      d={d}
                      vectorEffect="non-scaling-stroke"
                      className={
                        "edge " +
                        (!reached
                          ? "blocked"
                          : walking
                            ? visited.has(id)
                              ? "traced"
                              : "waiting"
                            : g > generation
                              ? "pending"
                              : sending
                                ? "sending"
                                : "")
                      }
                      strokeWidth={bottom > 24 ? 1.5 : 3}
                    />
                    {sending && lab.playing && model.levels[g].length <= 16 && (
                      <ellipse
                        className="particle"
                        rx={4 / view.scale}
                        ry={4 / vertical(view.scale)}
                        fill="#ffce39"
                        style={{
                          offsetPath: 'path("' + d + '")',
                          animationDuration: 0.72 / state.speed + "s",
                        }}
                      />
                    )}
                  </g>
                );
              })}
          </g>
          {model.nodes.map(nodeView)}
        </svg>
      </div>
      <div className="legend flex items-center justify-center flex-wrap">
        <span>
          <i className="root" />
          Pengirim awal
        </span>
        {walking ? (
          <>
            <span>
              <i className="visited" />
              Dikunjungi
            </span>
            <span>
              <i className="current" />
              Saat ini
            </span>
          </>
        ) : (
          <>
            <span>
              <i />
              Terjangkau
            </span>
            {generation < params.n && (
              <span>
                <i className="pending" />
                Menunggu
              </span>
            )}
          </>
        )}
        <span>
          <i className="stopped" />
          Intervensi
        </span>
        <span>
          <i className="blocked" />
          Dicegah
        </span>
      </div>
      {pitch * 0.89 < 30 && (
        <small className="block text-center pb-2">
          Ketuk G{params.n} untuk memperbesar, lalu geser pohon.
        </small>
      )}
      {selected && <Inspector lab={lab} node={model.nodes[selected - 1]} />}
    </div>
  );
  return (
    <section className="board">
      {graph}
      {!large && <Playback lab={lab} />}
    </section>
  );
}

function Inspector({ lab, node }: { lab: Lab; node: Vertex }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  const { model, state, select, experiment, walking, presenting } = lab;
  const { id, generation: g, children, reached, stopped, parent } = node;
  const descendants = total(state.params.b, state.params.n - g) - 1;
  const received = reached && (walking || state.generation >= g);
  return (
    <dialog
      ref={dialog}
      className="inspector"
      aria-labelledby="detail"
      onClose={() => select(null)}
    >
      <div className="flex justify-between items-center">
        <h2 id="detail">
          {person(id)} · G{g}
        </h2>
        <button aria-label="Tutup" onClick={() => select(null)}>
          <X />
        </button>
      </div>
      <dl>
        <dt>Induk</dt>
        <dd>{parent ? person(parent) : "Pengirim awal"}</dd>
        <dt>Anak dalam model</dt>
        <dd>{children.map(person).join(", ") || "Daun"}</dd>
        <dt>{id === 1 ? "Mulai" : received ? "Diterima" : "Jadwal terima"}</dt>
        <dd>{reached ? model.rows[g].time + " WIB" : "Dicegah"}</dd>
        <dt>Penerusan</dt>
        <dd>
          {!reached
            ? "Tidak terjangkau"
            : stopped
              ? "Dihentikan"
              : !children.length
                ? "Generasi akhir"
                : !received
                  ? "Menunggu pesan"
                  : walking || state.generation > g
                    ? "Diteruskan"
                    : "Menunggu giliran"}
        </dd>
        <dt>Intervensi</dt>
        <dd>{stopped ? "Aktif" : "Tidak"}</dd>
        <dt>Total keturunan</dt>
        <dd>{descendants}</dd>
      </dl>
      {!presenting && eligible(state.params, id) && reached && (
        <>
          <p>
            {stopped
              ? "Jika intervensi dicabut, " +
                descendants +
                " orang kembali terjangkau."
              : (model.target
                  ? "Ganti intervensi di " + person(model.target) + ". "
                  : "") +
                "Pesan tetap sampai di " +
                person(id) +
                ", tetapi " +
                descendants +
                " keturunannya tidak akan menerima pesan."}{" "}
            Simulasi akan dimulai ulang dari G0.
          </p>
          <button
            className="action w-full"
            onClick={() => experiment(state.params, stopped ? null : id)}
          >
            {stopped ? (
              <>
                <RotateCcw size={16} />
                Cabut Intervensi
              </>
            ) : (
              "Hentikan Penerusan"
            )}
          </button>
        </>
      )}
    </dialog>
  );
}
