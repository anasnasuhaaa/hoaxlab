# HoaxLab — Interactive Misinformation Simulation Laboratory

## 1. Role and mission

Act as a senior Next.js engineer, creative frontend developer, award-quality UI/UX designer, data visualization specialist, and discrete mathematics expert.

Build a complete, production-quality interactive educational web application called **HoaxLab**, a digital companion to our Discrete Mathematics PBL infographic at IPB University. It will be demonstrated live in front of university lecturers and students.

Build a memorable educational experience that makes abstract mathematical concepts understandable, engaging, visually impressive, and enjoyable to explore. Combine an interactive science museum exhibit, a visual algorithm playground, creative educational web design, and mathematically accurate simulations.

Do NOT build another generic AI-generated SaaS dashboard. Execute the implementation directly in the existing repository. Do not stop at planning, mockups, or code snippets.

## 2. Project resources

### Local infographic — primary art direction

The final infographic is already available at:

`public/images/infografis-strukdis.png`

Inspect this image **before making visual design decisions**. Use it as the primary reference for palette, typography characteristics, illustration style, graphic treatments, visual personality, academic content, and mathematical figures.

Display the actual image on the About page. Do not replace it with a placeholder, recreate it with AI, or modify the original unnecessarily. Adapt its visual identity into an interactive website, not a literal reproduction of the poster layout.

### Academic report

https://docs.google.com/document/d/1S-ayibGRY22i6VmJztt0ZbZtX1D6gFkeV5nN26rfDwI/edit

- Case: PBL02-06 — Hoaks Subsidi Pemerintah.
- Project: Analisis Kecepatan Penyebaran Hoaks dan Dampak Intervensi.
- Course: Struktur Diskrit (KOM120I).
- Institution: IPB University.

This specification is self-contained so implementation can proceed even if the external document is inaccessible.

### Fact-check source

https://turnbackhoax.id/articles/36157-penipuan-tautan-klaim-bantuan-subsidi-pemerintah-2026

The case concerns a Facebook post dated August 6, 2026 promoting a fraudulent government subsidy claim link, subsequently addressed by MAFINDO on August 16, 2026.

The real case provides research context; all forwarding networks, times, recipient counts, and intervention outcomes are mathematical simulations, not observed Facebook or WhatsApp forwarding records.

## 3. Existing technical environment

Next.js is already installed. Provided package versions:

```json
{
  "dependencies": {
    "next": "16.5.3",
    "react": "19.3.1",
    "react-dom": "19.3.1"
  },
  "devDependencies": {
    "@tailwindcss/turbopack": "4.3.3",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^10",
    "eslint-config-next": "16.5.3",
    "tailwindcss": "4.3.3",
    "typescript": "^5"
  }
}
```

Inspect the actual repository, package.json, lockfile, TypeScript and Tailwind configuration, and applicable AGENTS.md instructions before implementation. Respect the existing package manager. Preserve installed framework versions unless a demonstrated compatibility issue requires otherwise. Install only necessary dependencies. Do not initialize a new project or reinstall Next.js unnecessarily.

## 4. Technology and architecture

Use Next.js App Router, TypeScript, React, Tailwind CSS 4, custom UI, and shadcn/ui primitives where beneficial.

Recommended dependencies:

- `@xyflow/react` — interactive tree visualization.
- `motion` — purposeful animations.
- `recharts` — quantitative charts.
- `zustand` — application state with persistence.
- `lucide-react` — interface icons.
- `vitest` — mathematical unit testing.

Select compatible versions, or lighter alternatives when justified.

Strict constraints:

- No database, authentication, registration, or login.
- No unnecessary API routes or server-side functionality.
- No external simulation services, API keys, paid services, analytics, or telemetry.
- Run all mathematical simulation calculations locally in the browser.
- Persist meaningful user state through Local Storage.
- Use server components for static content and client components for interactive features where appropriate.
- Keep mathematical domain logic independent of React for deterministic testing.

## 5. Creative direction — this is NOT a dashboard

**Playful Educational Laboratory × Interactive Algorithm Playground × Illustrated Editorial Design**

Inspect the supplied infographic and carry its visual personality into the website. The website should feel like an authored, human-designed interactive educational exhibit, not a collection of default UI components.

### Visual language

- Bold, friendly, rounded display typography.
- Navy and blue foundations, bright yellow highlights, cream/light-blue surfaces, and green intervention indicators.
- Confident vector artwork, expressive yet disciplined composition, and meaningful motion.
- Strong hierarchy, large mathematical visualizations, intentional whitespace, and intuitive reading order.

Suggested palette, to refine after inspecting the infographic:

| Role | Color |
|---|---|
| Deep navy | #132E54 |
| Primary blue | #1565C0 |
| Sky blue | #69C7EE |
| Golden yellow | #FFC83D |
| Warm cream | #FFF8E7 |
| Light blue | #E5F3FF |
| Intervention green | #087C67 |
| Muted gray | #94A3B8 |

Use color semantically: yellow for initial sender and important highlights; blue for normal propagation; green for intervention; gray for prevented/unreachable nodes; navy for visual structure.

### Typography

Use **sans-serif fonts exclusively**, including mathematical explanations. Prefer Fredoka Bold or a similar rounded display font and Nunito Sans or a similar friendly body font. Choose the closest suitable combination to the actual infographic. Use tabular numbers for changing statistics when supported. Bundle fonts reliably if available and provide appropriate fallbacks; do not let unavailable external font downloads break builds.

### Original artwork

Create lightweight custom SVG/vector illustrations: a paper airplane carrying messages, a smartphone displaying an abstract suspicious message, message bubbles, a branching network, a shield, or a magnifying glass. Keep illustrations consistent and relevant. Never depict a functional phishing link or a fake credential collection form. The simulation must remain the focus.

### Concrete anti-AI-slop rules

- No generic SaaS/admin dashboard layout or cluttered navigation sidebar.
- No repetitive identical rounded cards, unnecessary chips, badges, section numbering, filler headings, or redundant copy.
- No oversized decorative hero delaying access to the functional simulator.
- No random gradients, glow, neon effects, glassmorphism, excessive shadows, generic robot mascots, or irrelevant stock imagery.
- No fake data or decorative statistics.
- No empty space without compositional purpose or gratuitous decoration.
- No default shadcn styling without substantial visual customization.
- Use illustrations, typography, graphic composition and meaningful interactions instead of simply wrapping every section in a card.
- Do not confuse minimalism with quality; preserve the infographic's expressive personality.

Make the whole interface visually cohesive. Design and review actual rendered screens, not just individual components.

## 6. Routes and navigation

Create exactly two main routes:

- `/` — Simulasi: the complete interactive laboratory.
- `/about` — Tentang Proyek: background, methodology, original infographic, team, and references.

Keep navigation compact: HoaxLab brand, Simulasi, Tentang Proyek, and a Mode Presentasi control on the simulation route. No unnecessary pages.

All user-visible interface copy must be natural, friendly **Bahasa Indonesia**. Technical identifiers and standard algorithm names may remain in English.

## 7. Main simulation workspace

Suggested heading: **Seberapa Cepat Hoaks Menyebar?**

Supporting copy: "Mulai dari satu pesan. Amati penyebarannya, hentikan penerusnya, dan lihat dampaknya."

On desktop, create a cohesive workspace with a compact illustrated introductory area, focused parameter controls, a large dominant tree canvas, contextual live statistics, a seekable generation timeline, and playback controls. The principal graph should be accessible without scrolling past a large landing section.

Offer workspace modes or tabs (not new main routes):

- Penyebaran
- BFS & DFS
- Uji Sensitivitas
- Validasi

On mobile, stack the workspace naturally, use compact or collapsible controls when needed, and allow canvas-specific pan/zoom without page-level horizontal overflow.

## 8. Mathematical simulation engine

Implement a deterministic rooted b-ary tree with:

- Initial sender P01, generation G0, simulated start 08.00 WIB.
- Official baseline: b = 2, n = 4, Δt = 30 minutes.
- Unique recipients only; no duplicate recipients.
- Each reached, non-intervened node before the final generation forwards to exactly b unique children.
- The final generation does not forward further.

Baseline recurrence: a₀ = 1; aₙ = b × aₙ₋₁.

Explicit solution without intervention: aₙ = bⁿ.

Cumulative reach: Sₙ = (bⁿ⁺¹ − 1)/(b − 1) for b > 1, and Sₙ = n + 1 for b = 1.

Reception rate: vₙ = aₙ / Δt for n ≥ 1.

The initial sender is included in cumulative reach but is not a new recipient. Generation zero has no reception rate.

| Generation | Time | Individuals aₙ | Cumulative Sₙ | Rate (people/min) |
|---|---|---:|---:|---:|
| G0 | 08.00 | 1 | 1 | — |
| G1 | 08.30 | 2 | 3 | 0.067 |
| G2 | 09.00 | 4 | 7 | 0.133 |
| G3 | 09.30 | 8 | 15 | 0.267 |
| G4 | 10.00 | 16 | 31 | 0.533 |

Official baseline: 31 nodes, 30 edges, 15 internal nodes, 16 leaves, height 4, 5 levels. It includes one initial sender and 30 new recipients.

Use full precision internally; round only for display, with Indonesian decimal formatting. Calculate all results using the engine; expected values are verification targets, not hardcoded UI data.

## 9. Interactive tree canvas

Use React Flow or an equivalent interactive graph implementation. Generate all nodes and edges programmatically using deterministic layout.

For b = 2, use official numbering: left child of Pᵢ = P₂ᵢ; right child = P₂ᵢ₊₁. For general b, use stable breadth-first numbering with deterministic parent-child assignments.

Create a visually distinctive dark navy canvas inspired by the infographic, with a subtle dot/grid texture, readable rounded nodes, blue/white reached recipients, yellow root, green intervention nodes, and muted dashed prevented edges.

Implement zoom in/out, pan, fit view, reset viewport, hover feedback, clickable nodes, a detail inspector, optional fullscreen, generation labels, times, and readable IDs. Users can explore the graph but cannot accidentally alter its mathematical structure by adding/removing edges or freely dragging nodes.

Node inspector: ID, generation, parent, children, simulated reception time, transmission status, intervention status, and descendant count when meaningful.

Distinguish initial sender, pending recipient, currently receiving, reached recipient, intervened recipient, prevented recipient, current traversal node, and visited traversal node. Use labels/line styles as well as color.

## 10. Animated propagation

Implement generation-based playback:

- Play/pause, next/previous generation, restart, seekable timeline, speed selector, fit view.
- Show simulated time separately from actual animation duration.
- Animate meaningful active transmissions using message particles, paper-plane/message indicators, active-edge highlights, and node activation.
- Avoid excessive simultaneous motion; simplify animation on larger trees.

Live statistics: current generation, simulated time, current generation count, cumulative reach so far, reception rate, projected final reach, projected prevented recipients.

Distinguish current results from projected final outcomes. Changing parameters must pause playback, cancel obsolete timers, rebuild the model, and restore a valid playback position. Prevent overlapping timers and stale updates.

## 11. Intervention playground

Provide three prominently accessible, independent official presets. Selecting an official preset restores b = 2, n = 4, Δt = 30.

### Scenario A — Tanpa Intervensi

- Generation counts: [1, 2, 4, 8, 16].
- Final reach 31; prevented 0; reduction 0%.

### Scenario B — Intervensi G2

P05 receives the message at 09.00 but stops forwarding.

- Generation counts: [1, 2, 4, 6, 12].
- Final reach 25; prevented 6; reduction 19.35%.
- Prevented IDs: P10, P11, P20, P21, P22, P23.

### Scenario C — Intervensi G1

P02 receives the message at 08.30 but stops forwarding.

- Generation counts: [1, 2, 2, 4, 8].
- Final reach 17; prevented 14; reduction 45.16%.
- Prevented IDs: P04, P05, P08, P09, P10, P11, P16, P17, P18, P19, P20, P21, P22, P23.

### Rules

aₖ₊₁ = b(aₖ − r), where k is the intervention generation and r is the number of reached recipients that stop forwarding at that generation. Continue the normal recurrence on revised counts in later generations without further intervention.

Reduction = (baseline reach − intervention reach) / baseline reach × 100%.

Intervened recipients remain counted; only descendants are prevented. Presets are independent, not cumulative. The official percentage denominator is 31 including the root.

### Custom experiment

Allow selection of an eligible non-leaf recipient on the graph. Offer **Hentikan Penerusan** in its detail panel. Preview affected descendants, apply intervention, distinguish the selected node, gray out prevented branches with dashed edges, animate transitions, recalculate statistics and charts, and explain the effect.

Support removing or replacing the intervention. A single target is sufficient; multiple targets at the same generation are optional if correctly implemented, avoiding duplicate prevention counts and unreachable target errors.

If configuration changes after forwarding has occurred, explicitly rewind/restart the run rather than pretending a new intervention retroactively prevented earlier transmissions.

Clearly label custom experiments separately from official presets.

### Key visual moment

Make the 31 → 17 transition satisfying through meaningful motion and visibly disconnected branches. Emphasize **45,16%** reduction, with 14 receptions prevented by stopping P02 in G1. Avoid confetti or unrelated gamification: the scientific insight is the payoff.

## 12. BFS and DFS visualizer

Implement BFS (queue) and DFS (pre-order with left-to-right priority, recursion or stack) on the same reachable tree.

- Algorithm selector, play/pause, previous/next step, reset, speed, current and visited node highlights, progress counter, complete visitation sequence.
- Show actual BFS queue and accurately labeled DFS stack/recursion stack.
- Intervened recipients remain visitable; prevented descendants are excluded.
- Keep traversal state and playback independent of propagation playback.

Official baseline BFS: P01 through P31 in ascending order.

Official baseline DFS:

P01, P02, P04, P08, P16, P17, P09, P18, P19, P05, P10, P20, P21, P11, P22, P23, P03, P06, P12, P24, P25, P13, P26, P27, P07, P14, P28, P29, P15, P30, P31.

Explanations:

- "BFS menelusuri pohon generasi demi generasi menggunakan antrean."
- "DFS menelusuri satu cabang hingga mencapai daun, kemudian kembali ke cabang lainnya."

Explicitly distinguish DFS visitation order from chronological message transmission.

## 13. Parameter experiments and sensitivity

Allow b = 1–4 (integers), n = 1–4 (integers), and Δt = 10–60 minutes. Respect the assignment's maximum generation limit; the largest tree is 341 nodes.

Regenerate tree, counts, rates, duration and validation after parameter changes. For larger trees, use stable positioning, simplified node rendering and animation density, zoom/fit/level focus.

Official sensitivity experiment (without intervention, n = 4, Δt = 30):

| b | Total reach |
|---|---:|
| 1 | 5 |
| 2 | 31 |
| 3 | 121 |
| 4 | 341 |

Use accurate proportional charts. Highlight that b = 2 to b = 4 increases simulated reach exactly 11 times (31 to 341). Make the section interactive; distinguish custom experiments from the official one.

## 14. Charts, tables, and mathematical explanations

Drive every visualization from actual calculated data.

- Growth chart: new individuals (root clearly identified at G0), cumulative reach, optional baseline vs intervention.
- Reception rate: table/independent chart or clearly labeled axis; do not confuse rates and counts.
- Scenario comparison: accurate proportional reach, prevented counts and percentage reduction.
- Sensitivity chart: actual proportional reach vs branching factor.
- Generation table: generation, time, individuals, cumulative reach and rate.

Use readable labels, units, legends, responsive tooltips; avoid redundant charts.

Provide compact contextual or expandable mathematical explanations for recurrence, explicit solution, cumulative counting, rate, and intervention.

Induction:

1. Basis: a₀ = 1 = b⁰.
2. Hipotesis: assume aₖ = bᵏ.
3. Langkah induksi: aₖ₊₁ = b × aₖ = b × bᵏ = bᵏ⁺¹.
4. Therefore the baseline formula holds for every integer n ≥ 0.

Update numerical substitutions for current parameters and do not describe closed-form baseline counts as actual intervened counts.

## 15. Independent mathematical validation

Compare independently calculated results:

1. Analytical recurrence and counting.
2. Reached graph node count.
3. BFS visitation count.
4. DFS visitation count.

| Method | A | B | C |
|---|---:|---:|---:|
| Recurrence | 31 | 25 | 17 |
| Reachable nodes | 31 | 25 | 17 |
| BFS | 31 | 25 | 17 |
| DFS | 31 | 25 | 17 |

Use distinct computation paths; never populate all columns from the same variable and claim independent validation. Show success only when all agree; surface actual discrepancies. Support validation for custom experiments.

## 16. Dedicated presentation mode

High-priority classroom feature: **Mode Presentasi**.

Make an interactive teaching exhibit with enlarged graph, statistics and text, high contrast, minimal controls, optional browser fullscreen with fallback, keyboard navigation, stage controls and easy exit.

Guided stages:

1. **Satu Pesan, 31 Individu** — animate baseline propagation.
2. **Hentikan P05** — compare 31 to 25.
3. **Hentikan Lebih Dini** — compare 31 to 17; highlight 45,16%.
4. **Dua Cara Menelusuri Pohon** — demonstrate BFS and DFS.
5. **Bagaimana Jika Percabangannya Bertambah?** — compare sensitivity.
6. **Empat Cara, Hasilnya Sama** — cross-validation and conclusion.

Each stage applies appropriate configuration and concise presenter-friendly explanations. Keep stage navigation distinct from step navigation. Space = play/pause; Arrow Right/Left = next/previous generation or traversal step; Escape = exit fullscreen or presentation mode. Do not hijack input or other focused controls.

## 17. About page

Create a separate `/about` with an illustrated editorial composition that shares the app's visual identity.

- Explain the project background and actual government subsidy hoax case.
- Explain how pencacahan, relasi rekurensi, induksi matematika, tree, BFS and DFS integrate within the simulation.
- Display the actual local image at `/images/infografis-strukdis.png` with responsive preview, zoomable/full-size accessible dialog, and open or download action. Do not duplicate or replace the original.

### Academic identity

**Kelompok 18 — Paralel 2**

| Nama | NIM |
|---|---|
| Naila Anandini Yusuf | M0403251101 |
| Anas Nasuha | M0403251114 |
| Nurjihan Rihhadatul Aisya | M0403251081 |

Program Studi Ilmu Komputer — IPB University.

Mata kuliah: Struktur Diskrit (KOM120I).

Dosen pengampu: Lailan Sahrina Hasibuan, S.Kom., M.Kom.

Use official IPB branding only if a verified or supplied asset is available. Do not invent portraits, roles, biographies, or logos.

### References

- Google Docs academic report: https://docs.google.com/document/d/1S-ayibGRY22i6VmJztt0ZbZtX1D6gFkeV5nN26rfDwI/edit
- MAFINDO fact-check: https://turnbackhoax.id/articles/36157-penipuan-tautan-klaim-bantuan-subsidi-pemerintah-2026
- Vosoughi, Roy & Aral (2018), The spread of true and false news online, https://doi.org/10.1126/science.aap9559
- Rosen, K. H. (2019), Discrete Mathematics and Its Applications, 8th edition.

Discuss limitations: unique recipients, constant forwarding interval and branching factor, simplified tree network, simulated rather than empirical outcomes.

Visible disclosure throughout the application:

**"Seluruh angka penyebaran dan intervensi merupakan hasil simulasi matematika, bukan data penyebaran aktual."**

## 18. Local Storage persistence

Use a versioned schema. Persist simulation parameters, scenario, custom target, generation, playback speed, workspace mode, traversal algorithm and step, display preferences, and presentation stage where meaningful.

Do not persist active timers or redundant derived graphs/chart data. Rebuild deterministically.

Handle first visit, refresh, corrupt values, obsolete schema, invalid targets/steps after parameter changes, unavailable Local Storage, and SSR/client hydration consistency. On refresh, restore state but keep playback paused.

Separate actions:

- **Ulangi Simulasi** — restart playback with current configuration.
- **Reset ke Model Awal** — restore official baseline and clear obsolete experiment preferences.

Provide useful feedback for meaningful changes.

## 19. Accessibility and responsiveness

Support desktop, laptops, tablets, mobile and classroom projectors. Use semantic HTML, adequate contrast, keyboard focus, accessible labels, meaningful tooltips, touch targets, responsive charts and reduced-motion support. Avoid clipping, overlap, inaccessible icon-only controls or color-only semantics.

Canvas-specific panning and zooming are acceptable on narrow displays; page-level horizontal overflow is not.

Provide responsive performance for 341 nodes, stable graph identifiers, appropriate memoization, timer and listener cleanup, and avoid unnecessary repeated calculation.

## 20. Maintainable code organization

Adapt structure to the existing repository:

```text
app/
  layout.tsx
  page.tsx
  about/page.tsx
  globals.css
components/
  layout/
  simulation/
  intervention/
  traversal/
  sensitivity/
  charts/
  math/
  validation/
  presentation/
  about/
  ui/
lib/
  simulation/
    types.ts
    tree.ts
    recurrence.ts
    intervention.ts
    traversal.ts
    statistics.ts
    validation.ts
    presets.ts
    format.ts
stores/
  simulation-store.ts
tests/
  simulation.test.ts
  intervention.test.ts
  traversal.test.ts
  validation.test.ts
public/
  images/infografis-strukdis.png
  illustrations/
```

Keep domain mathematics, graph generation, visualization, playback, persistence and UI separate. Centralize presets and constants. Use meaningful names and focused components, not giant pages or unnecessary abstractions.

## 21. Automated mathematical testing

Mandatory deterministic tests:

- Baseline: 31 nodes, 30 edges, counts [1,2,4,8,16], cumulative [1,3,7,15,31], parent-child relationships, 15 internal and 16 leaf nodes, accurate rates.
- Intervention: 25 and 17 reached, 6 and 14 prevented, exact prevented IDs, intervened targets remain counted, percentage rounding, custom target pruning.
- Traversal: exact BFS and DFS baseline sequences, no duplicate visits, exclude prevented recipients, retain intervened targets, counts match reachability.
- Sensitivity: b = 1,2,3,4 and n = 4 yield 5,31,121,341 respectively; supported parameter combinations produce correct totals.
- Independent validation: analytical recurrence, graph reachability, BFS and DFS agree.
- App behavior: state restoration, invalid Local Storage fallback, scenario switching, playback pause/restart, configuration changes, no overlapping timers, presentation navigation, both routes.

## 22. Browser review and refinement

Start the dev server and use available browser tools to inspect the actual application.

Test baseline propagation, P05/P02 interventions, BFS/DFS stepping, sensitivity charts, presentation, About and the actual infographic, refresh persistence, desktop and mobile.

Perform a meaningful visual refinement pass. Fix visual hierarchy, awkward spacing, alignment, clipped labels, incorrect edges, overlapping controls, contrast, chart legibility and excessive animations. Review whether it still looks like generic AI dashboard design.

Do not stop after the first working draft. Report limitations honestly if browser tools are unavailable.

## 23. Required verification

Run compatible commands for unit tests, ESLint, TypeScript checking and production build. Add practical package scripts if needed. Fix errors before declaring completion. Never disable lint rules, suppress types, weaken tests or skip build checks merely to report success.

## 24. Acceptance checklist

### Functionality

- [ ] Both routes work.
- [ ] Programmatically generated interactive tree.
- [ ] Functional propagation playback and official scenarios.
- [ ] Custom intervention.
- [ ] Animated BFS/DFS and real algorithm states.
- [ ] Interactive sensitivity analysis.
- [ ] Independent mathematical validation.
- [ ] Guided presentation mode.
- [ ] Local Storage restores progress, paused after refresh.
- [ ] Actual local infographic on About.

### Design

- [ ] Distinctively inspired by the supplied infographic.
- [ ] Expressive sans-serif typography and coherent colors.
- [ ] Original relevant artwork and deliberate visual hierarchy.
- [ ] Mathematical visualization dominates.
- [ ] Purposeful animation and satisfying interventions.
- [ ] No generic AI-slop dashboard patterns.
- [ ] Projector-readable, responsive desktop/mobile, no unintended overlap.

### Engineering

- [ ] No authentication, database or unnecessary backend.
- [ ] Maintainable modular architecture.
- [ ] Mathematical unit tests, lint, type check and production build pass.

## 25. Execution and delivery

Proceed autonomously. Inspect the repository and actual infographic first, formulate a concise plan, implement, test, inspect rendered screens and refine the result.

Prioritize mathematical correctness, outstanding visual design, engaging interactions, presentation usability, maintainability, and reliable testing. Avoid unrelated features and unnecessary engineering. Do not ask for routine aesthetic or engineering decisions.

Do not create a Git commit or push changes unless explicitly requested.

Provide a concise final report listing completed features, dependencies added, architectural choices, calculated validation results, test/lint/type-check/build outcomes, how to run the application, and remaining limitations.

Only claim operations actually performed successfully.

The goal is a website that makes lecturers want to explore the mathematical model themselves, rather than simply watch us explain it.

**Build a memorable educational experience. Make the mathematics come alive. Avoid AI slop.**
