"use client";
import {
  Network,
  Route,
  ChartColumnIncreasing,
  BadgeCheck,
  MousePointerClick,
} from "lucide-react";
import { Disclosure, Header } from "@/components/frame";
import { modes } from "@/lib/simulation/session";
import { Growth, Sensitivity, Validation } from "../charts/analysis";
import { Tree } from "./tree";
import { Playback, Settings, Stats, WalkControls } from "./controls";
import { PresentationBar } from "./presentation";
import { useLab } from "./use-lab";

const icons = [Network, Route, ChartColumnIncreasing, BadgeCheck];
export default function Laboratory({
  children,
}: {
  children: React.ReactNode;
}) {
  const lab = useLab();
  const { state, model, walking, presenting, present, update } = lab;
  const tree = state.mode === modes[0] || walking;
  return (
    <>
      {!presenting && <Header onPresent={() => present(state.stage)} />}
      <main className={presenting ? "wrap demo" : "wrap"}>
        {presenting ? (
          <PresentationBar lab={lab} />
        ) : (
          <>
            {children}
            <div className="tabs flex" role="group" aria-label="Ruang kerja">
              {modes.map((mode, i) => {
                const Icon = icons[i];
                return (
                  <button
                    key={mode}
                    aria-pressed={mode === state.mode}
                    onClick={() => update({ mode })}
                  >
                    <Icon />
                    {mode}
                  </button>
                );
              })}
            </div>
          </>
        )}
        <div className={"workspace " + (presenting && !walking ? "solo" : "")}>
          {tree ? (
            <section className="board">
              <Tree
                key={[state.params.b, state.params.n, presenting].join("-")}
                lab={lab}
              />
              <Playback lab={lab} />
            </section>
          ) : state.mode === modes[2] ? (
            <Sensitivity key={state.params.b} model={model} />
          ) : (
            <Validation model={model} />
          )}
          {walking ? (
            <WalkControls lab={lab} />
          ) : (
            !presenting && <Settings lab={lab} />
          )}
        </div>
        {tree && !walking && <Stats lab={lab} />}
        {!presenting && tree && !walking && (
          <>
            <div className="tips flex items-center flex-wrap gap-2">
              <MousePointerClick size={20} />
              Pilih simpul untuk melihat detail atau menghentikan penerusan.
              <label className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  checked={state.times}
                  onChange={() => update({ times: !state.times })}
                />
                Tampilkan waktu
              </label>
            </div>
            <Growth model={model} />
          </>
        )}
        <Disclosure />
        {lab.notice && (
          <div role="status" className="notice">
            {lab.notice}
          </div>
        )}
      </main>
    </>
  );
}
