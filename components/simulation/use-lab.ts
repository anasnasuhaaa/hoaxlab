import { useEffect, useMemo, useState } from "react"
import { baseline, presets, simulate, type Official, type Parameters } from "@/lib/simulation/model"
import { initial, key, modes, restore, stageSession, type Session } from "@/lib/simulation/session"
import { traverse } from "@/lib/simulation/traversal"

export function useLab() {
  const [saved, setSaved] = useState<Session | null>(null)
  const [slide, setSlide] = useState<Session | null>(null)
  const [playing, play] = useState(false)
  const [selected, select] = useState<number | null>(null)
  const [notice, notify] = useState("")
  const state = slide ?? saved ?? initial
  const {params, target, mode, algorithm, generation, step, speed} = state
  const model = useMemo(() => simulate(params,target), [params,target])
  const traversal = useMemo(() => traverse(model,algorithm), [model,algorithm])
  const walking = mode === modes[1]
  const position = walking ? step : generation
  const limit = walking ? traversal.order.length : params.n
  const field = walking ? "step" : "generation"
  const set = slide ? setSlide : setSaved

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
    try { setSaved(restore(localStorage.getItem(key))) }
    catch { setSaved(initial) }
    })
    return () => cancelAnimationFrame(frame)
  }, [])
  useEffect(() => {
    if (saved) {
      try { localStorage.setItem(key, JSON.stringify({version:1, session:saved})) }
      catch { /* Private browsing can disable storage. */ }
    }
  },[saved])
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => notify(""), 2700)
    return () => clearTimeout(timer)
  },[notice])
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      set(current => current && {...current, [field]: position + 1})
      if (position + 1 >= limit) play(false)
    }, (walking ? 800 : 1400) / speed)
    return () => clearTimeout(timer)
  }, [playing, position, field, limit, walking, speed, set, model])

  function update(values: Partial<Session>) {
    notify("")
    play(false)
    select(null)
    set({...state,...values})
  }
  function seek(value: number) {
    update({[field]: Math.min(limit,Math.max(0,value))})
  }
  function toggle() {
    notify("")
    if (position === limit) seek(0)
    select(null)
    play(!playing)
  }
  function preset(scenario: Official) {
    update({scenario,params:baseline,target:presets[scenario].target,step:0,generation:0})
    notify("Model resmi dipulihkan. Simulasi kembali ke G0.")
  }
  function experiment(params: Parameters, target: number | null = null) {
    update({params,scenario:"Kustom",target,step:0,generation:0})
    notify("Eksperimen kustom dimulai ulang dari G0.")
  }
  function present(stage: number | null) {
    select(null)
    notify("")
    play(stage !== null && stage < 3)
    setSlide(stage === null ? null : stageSession(stage))
    if (stage !== null) setSaved({...saved ?? initial,stage})
    window.scrollTo(0,0)
  }
  return { state, model, traversal, walking, position, limit, playing, play, selected, select,
    notice, presenting: !!slide, present, update, seek, toggle, preset, experiment, 
    reset: () => { update({...initial,generation:0}); notify("Model awal dipulihkan.") },
    changeSpeed: (speed:number) => set({...state,speed}) }
}
export type Lab = ReturnType<typeof useLab>
