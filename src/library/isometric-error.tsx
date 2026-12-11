"use client";

import * as React from "react";

/**
 * IsometricError — an isometric "something broke" illustration for 500 / error pages.
 * A web-page wireframe lies flat in isometric view, sketches itself in and turns red, then one
 * failure scene rises out of it: a pulled plug, a cut cable, a blown fuse, a sparking wall socket,
 * a lightning-struck screen, or a glitching voxel ERROR on a page whose edge flickers like a bad
 * circuit. Sparks flicker slowly; hover parts or lifts the pieces.
 * Zero dependencies · React + Tailwind · respects prefers-reduced-motion.
 */

export type IsometricErrorVariant = "plug" | "cable" | "fuse" | "socket" | "strike" | "glitch";

export type IsometricErrorProps = {
  /** Which failure scene to draw. Default "glitch". */
  variant?: IsometricErrorVariant;
  /** Danger colour: the red layout, sparks and glow. Default "#f87171". */
  accent?: string;
  /** Line colour for wireframes and bright spark cores. Default "#e5e7eb". */
  ink?: string;
  /** Secondary colour of the offset glitch copies ("glitch" variant). Default "#60a5fa". */
  glitch?: string;
  /** Background the drawing sits on, used for solid fills. Default "#0a0a0c". */
  surface?: string;
  /** false = the calm still version: fully drawn, sparks at a dim rest. Default true. */
  animated?: boolean;
  /** Hover parts or lifts the pieces. Default true. */
  interactive?: boolean;
  /** Accessible label of the illustration. Default "Error, something went wrong". */
  label?: string;
  className?: string;
};

const EASE_OUT = "cubic-bezier(.22,1,.36,1)";
const EASE_SMOOTH = "cubic-bezier(.2,.8,.2,1)";

// Resting styles are the calm still state; animations only run under data-animated="true".
const css = `
.gx-ie-zap{opacity:.5}
.gx-ie-copy{opacity:0}
.gx-ie-neon{stroke-dasharray:.22 .78}
.gx-ie-hv{transition:transform .4s ${EASE_SMOOTH}}
.gx-ie[data-interactive="true"]:hover .gx-ie-hv{transform:translate(var(--hx,0px),var(--hy,0px))}
.gx-ie-crack{transition:stroke-opacity .3s ${EASE_SMOOTH}}
.gx-ie[data-interactive="true"]:hover .gx-ie-crack{stroke-opacity:1}
.gx-ie[data-animated="true"] .gx-ie-rise{animation:gx-ie-rise 1s ${EASE_SMOOTH} both}
.gx-ie[data-animated="true"] .gx-ie-late{animation:gx-ie-fade 1s ease 1.6s both}
.gx-ie[data-animated="true"] .gx-ie-sketch{stroke-dasharray:1;animation:gx-ie-sketch 1.1s ${EASE_OUT} both}
.gx-ie[data-animated="true"] .gx-ie-emerge{animation:gx-ie-emerge 1.4s ${EASE_OUT} 1.6s both}
.gx-ie[data-animated="true"] .gx-ie-glow{animation:gx-ie-fade .9s ${EASE_OUT} 3.3s both}
.gx-ie[data-animated="true"] .gx-ie-zap{animation:gx-ie-zap 2.8s linear infinite}
.gx-ie[data-animated="true"] .gx-ie-neon{animation:gx-ie-neon 6s linear infinite}
.gx-ie[data-animated="true"] .gx-ie-glitch{animation:gx-ie-glitch 3.4s steps(1,end) infinite}
.gx-ie[data-animated="true"] .gx-ie-copy{animation:gx-ie-copy 3.4s steps(1,end) infinite}
@keyframes gx-ie-rise{from{opacity:0;transform:translateY(8px)}}
@keyframes gx-ie-fade{from{opacity:0}}
@keyframes gx-ie-sketch{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes gx-ie-emerge{from{opacity:0;transform:translateY(var(--emerge,24px))}30%{opacity:1}}
@keyframes gx-ie-zap{0%,100%{opacity:.5}3%,9%{opacity:1}6%{opacity:.65}14%{opacity:.5}}
@keyframes gx-ie-neon{to{stroke-dashoffset:-1}}
@keyframes gx-ie-glitch{0%,88%,100%{transform:translate(0,0)}89%{transform:translate(2px,0)}91%{transform:translate(-2px,1px)}93%{transform:translate(1px,-1px)}}
@keyframes gx-ie-copy{0%,88%,96%,100%{opacity:0;transform:translate(0,0)}89%{opacity:1;transform:translate(-3px,1px)}91%{opacity:.8;transform:translate(3px,-1px)}94%{opacity:1;transform:translate(-1.5px,0)}}
@media (prefers-reduced-motion:reduce){.gx-ie *{animation:none!important;transition:none!important}}
`;

type Palette = { accent: string; ink: string; glitch: string; surface: string; raised: string };
type ArtProps = { c: Palette; glow: string; uid: string };

/* ── Shared geometry: one page sheet drawn flat around (120, 110), laid down in isometric view ── */

const FRAME = "M60 70H180V150H60Z";
const iso = (cy: number, k = 1) =>
  `translate(120 ${cy}) matrix(.7 -.4 .7 .4 0 0) scale(${k}) translate(-120 -110)`;
// The screen as a wireframe: browser bar, nav, hero, image, three cards.
const SCREEN = [
  "M60 78H180",
  "M63.5 74h1M67.5 74h1M71.5 74h1",
  "M80 72.5H130V75.5H80Z",
  "M66 82h6v4h-6ZM140 84H148M152 84H160M164 84H174",
  "M66 94H112M66 100H104",
  "M66 106H100",
  "M66 112h18v6h-18Z",
  "M120 90h54v32h-54ZM120 122L136 106L146 114L156 102L174 122M167 97a3 3 0 1 0-.01 0",
  "M66 128h32v16h-32ZM104 128h32v16h-32ZM140 128h32v16h-32Z",
  "M66 134H98M104 134H136M140 134H172M70 139H88M108 139H126M144 139H162",
] as const;
// CAD dimension marks along two edges of the screen.
const DIMENSIONS = "M60 155V161M180 155V161M60 158H180M55 70H49M55 150H49M52 70V150";
const LOW = 156;
const K = 1.1;

const zap = (i: number): React.CSSProperties => ({ animationDelay: `${i * 0.45}s` });
const lift = (px: number): React.CSSProperties => ({ "--emerge": `${px}px` }) as React.CSSProperties;
const hover = (x: number, y: number): React.CSSProperties =>
  ({ "--hx": `${x}px`, "--hy": `${y}px` }) as React.CSSProperties;

/** Paths that draw themselves in one after another (need pathLength 1). */
function Strokes({ paths, from, step = 120 }: { paths: readonly string[]; from: number; step?: number }) {
  return paths.map((d, i) => (
    <path
      key={d}
      d={d}
      pathLength={1}
      className="gx-ie-sketch"
      style={{ animationDelay: `${from + i * step}ms` }}
    />
  ));
}

// The screen's four sides and small arcs jumping off its edge (page plane).
const EDGE_SIDES = ["M60 70H180", "M180 70V150", "M180 150H60", "M60 150V70"] as const;
const EDGE_ARCS = [
  "M92 70l2-4 2 3 2-5 2 4",
  "M180 98l4 2-3 2 5 2-4 2",
  "M146 150l-2 4-2-3-2 5-2-4",
  "M60 124l-4-2 3-2-5-2 4-2",
  "M160 70l1-3 2 2 1-4",
] as const;

/** The layout's edge failing like a bad circuit: sides flicker, small arcs spark off it. */
function EdgeFault({ c, glow }: { c: Palette; glow: string }) {
  return (
    <g className="gx-ie-glow">
      {EDGE_SIDES.map((d, i) => (
        <g key={d} className="gx-ie-zap" style={{ animationDelay: `${i * 0.7}s` }}>
          <path d={d} stroke={c.accent} strokeOpacity={0.6} strokeWidth="4" filter={glow} />
          <path d={d} stroke={c.accent} strokeWidth="1.2" />
        </g>
      ))}
      {EDGE_ARCS.map((d, i) => (
        <g key={d} className="gx-ie-zap" style={{ animationDelay: `${0.3 + i * 0.55}s` }}>
          <path d={d} stroke={c.accent} strokeOpacity={0.7} strokeWidth="2.4" filter={glow} />
          <path d={d} stroke={c.ink} strokeWidth=".5" />
        </g>
      ))}
    </g>
  );
}

/** A flickering bolt: blurred glow plus a thin bright core. */
function Bolt({ d, c, glow, i, width = 3.2 }: { d: string; c: Palette; glow: string; i: number; width?: number }) {
  return (
    <g className="gx-ie-zap" style={zap(i)}>
      <path d={d} stroke={c.accent} strokeOpacity={0.75} strokeWidth={width} filter={glow} />
      <path d={d} stroke={c.ink} strokeWidth=".7" />
    </g>
  );
}

/** A soft glow pooled on the layout. */
function Pool({ c, glow, cx = 120, cy = 154, rx = 28 }: { c: Palette; glow: string; cx?: number; cy?: number; rx?: number }) {
  return (
    <ellipse
      cx={cx}
      cy={cy}
      rx={rx}
      ry={rx * 0.36}
      className="gx-ie-glow"
      fill={c.accent}
      fillOpacity={0.2}
      filter={glow}
    />
  );
}

/* ── plug: a plug and socket pulled apart in mid-air, sparking ─────────────────── */

const PLUG = "M86 114h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H86ZM80 119h6v6h-6Z";
const SOCKET = "M129 111h13a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3h-13ZM145 116h5v12h-5Z";
const SPARKS = [
  "M111 118l4-3 2 4 3-3 3 3 3-2 3 1",
  "M111 126l3 3 3-4 3 4 3-3 2 2 4-2",
  "M112 122l5 1 2-3 4 4 2-3 4 1",
] as const;
const BOLTS = [
  { d: "M117 127l-4 7 3 1-5 8 3 1-4 7", at: [110, 151] },
  { d: "M123 127l3 6-3 2 5 7-2 2 4 6", at: [130, 150] },
  { d: "M120 129l1 8-3 3 2 8-1 8", at: [119, 156] },
] as const;

function FloatingPlug({ c, glow }: ArtProps) {
  return (
    <>
      <Pool c={c} glow={glow} />
      <g className="gx-ie-glow">
        {BOLTS.map(({ d, at: [x, y] }, i) => (
          <g key={d}>
            <Bolt d={d} c={c} glow={glow} i={i + 1} />
            <ellipse
              cx={x}
              cy={y}
              rx="4"
              ry="2.3"
              className="gx-ie-zap"
              style={zap(i + 1)}
              stroke={c.accent}
              strokeWidth=".6"
            />
          </g>
        ))}
      </g>
      <g className="gx-ie-emerge" style={lift(28)}>
        <g transform="translate(120 124) rotate(-30) scale(1.15) translate(-120 -122)">
          <g className="gx-ie-hv" style={hover(-6, 0)}>
            <path d="M66 132C76 132 72 122 80 122" stroke={c.ink} strokeOpacity={0.7} strokeWidth="2.4" />
            <path d={PLUG} fill={c.surface} stroke={c.ink} strokeOpacity={0.7} strokeWidth="1" />
            <path d="M91 114v16M95 114v16" stroke={c.ink} strokeOpacity={0.25} strokeWidth=".6" />
            <path d="M103 118h8M103 126h8" stroke={c.ink} strokeWidth="2" />
          </g>
          <g className="gx-ie-hv" style={hover(6, 0)}>
            <path d="M150 122C160 122 164 112 176 112" stroke={c.ink} strokeOpacity={0.7} strokeWidth="2.4" />
            <path d={SOCKET} fill={c.surface} stroke={c.ink} strokeOpacity={0.7} strokeWidth="1" />
            <path d="M131 118h3M131 126h3" stroke={c.accent} strokeWidth="2" />
          </g>
          <circle cx="120" cy="122" r="7" className="gx-ie-zap" fill={c.accent} fillOpacity={0.5} filter={glow} />
          {SPARKS.map((d, i) => (
            <Bolt key={d} d={d} c={c} glow={glow} i={i} width={2.2} />
          ))}
        </g>
      </g>
    </>
  );
}

/* ── cable: a cut cable lying on the layout, its far ends fading out ───────────── */

// Drawn flat on the page plane, then laid down with iso(); the cut ends sit at x 104 and 136.
const CABLE_L = "M0 132H28C58 132 70 112 104 112";
const CABLE_R = "M136 108C162 108 172 90 212 90H240";
const CORE_L = `${CABLE_L}h3`;
const CORE_R = "M133 108h3";
const FRAY_L = "M107 111.2l4.5-2.6M107 112h5M107 112.8l4.5 2.6";
const FRAY_R = "M133 107.2l-4.5-2.6M133 108h-5M133 108.8l-4.5 2.6";
// Sparks rising off the cut (screen space; the cut sits at (120, 150)).
const CUT_SPARKS = [
  "M116 150l-2-5 3-1-2-6 3-1-1-5",
  "M121 149l2-6-3-2 3-6-2-2 3-6",
  "M124 151l5-3 1 3 5-4",
  "M115 152l-5-2 0 3-5-3",
] as const;

function CutCable({ c, glow, uid }: ArtProps) {
  const cut = 150;
  const fade = `${uid}-fade`;
  // Hollow sheath with butt ends, a cross-section ring at the cut, and a bare core sticking out.
  const cable = (d: string, core: string, fray: string, end: [number, number]) => (
    <g transform={iso(cut, K)} mask={`url(#${fade}-m)`}>
      <path d={d} stroke={c.ink} strokeOpacity={0.7} strokeWidth="6" strokeLinecap="butt" />
      <path d={d} stroke={c.surface} strokeWidth="3.6" strokeLinecap="butt" />
      <ellipse cx={end[0]} cy={end[1]} rx="1" ry="3" fill={c.surface} stroke={c.ink} strokeOpacity={0.7} strokeWidth=".6" />
      <path d={core} stroke={c.accent} strokeOpacity={0.8} strokeWidth="1.4" />
      <path d={fray} stroke={c.accent} strokeWidth=".8" />
    </g>
  );
  return (
    <>
      <defs>
        <linearGradient id={fade} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="240" y2="0">
          <stop offset=".08" stopColor="#fff" stopOpacity="0" />
          <stop offset=".3" stopColor="#fff" />
          <stop offset=".72" stopColor="#fff" />
          <stop offset=".94" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${fade}-m`} maskUnits="userSpaceOnUse" x="-20" y="40" width="280" height="140">
          <rect x="-20" y="40" width="280" height="140" fill={`url(#${fade})`} />
        </mask>
      </defs>
      <Pool c={c} glow={glow} cy={cut + 2} rx={22} />
      <g className="gx-ie-emerge" style={lift(10)}>
        <g className="gx-ie-hv" style={hover(4, -2)}>
          {cable(CABLE_L, CORE_L, FRAY_L, [104, 112])}
        </g>
        <g className="gx-ie-hv" style={hover(-4, 2)}>
          {cable(CABLE_R, CORE_R, FRAY_R, [136, 108])}
        </g>
      </g>
      <g className="gx-ie-glow">
        <circle cx="120" cy={cut} r="6" className="gx-ie-zap" fill={c.accent} fillOpacity={0.5} filter={glow} />
        {CUT_SPARKS.map((d, i) => (
          <Bolt key={d} d={d} c={c} glow={glow} i={i} width={2.4} />
        ))}
      </g>
    </>
  );
}

/* ── fuse: a blown glass fuse standing on red circuit traces ───────────────────── */

const TRACES =
  "M120 110H150V92H168M120 110H96V126H72M120 110V128H138V142M120 110V96H104V80M150 92h0M96 126h0";
const PADS = [
  [168, 92],
  [72, 126],
  [138, 142],
  [104, 80],
] as const;

function BlownFuse({ c, glow }: ArtProps) {
  const metal = { style: { fill: c.raised }, stroke: c.ink, strokeOpacity: 0.7, strokeWidth: 1 };
  return (
    <>
      <g transform={iso(LOW, K)} className="gx-ie-glow">
        <path d={TRACES} stroke={c.accent} strokeOpacity={0.4} strokeWidth="3" filter={glow} />
        <path d={TRACES} pathLength={1} className="gx-ie-neon" stroke={c.accent} strokeWidth="1" />
        <path d={TRACES} stroke={c.accent} strokeOpacity={0.5} strokeWidth=".6" />
        {PADS.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="2.2" fill={c.surface} stroke={c.accent} strokeWidth=".8" />
        ))}
      </g>
      <Pool c={c} glow={glow} cy={LOW} rx={18} />
      <g className="gx-ie-emerge" style={lift(20)}>
        <g className="gx-ie-hv" style={hover(0, -6)}>
          {/* Glass tube between two metal caps, seen slightly from above. */}
          <path d="M110 115V147A10 3.6 0 0 0 130 147V115" fill={c.surface} fillOpacity={0.7} stroke={c.ink} strokeOpacity={0.7} strokeWidth="1" />
          <path d="M113 118V145" stroke={c.ink} strokeOpacity={0.25} strokeWidth=".6" />
          <path d="M108 146v4a12 4.4 0 0 0 24 0v-4" {...metal} />
          <ellipse cx="120" cy="146" rx="12" ry="4.4" {...metal} />
          <path d="M110 147A10 3.6 0 0 0 130 147" stroke={c.ink} strokeOpacity={0.7} strokeWidth="1" />
          <path d="M108 112v4a12 4.4 0 0 0 24 0v-4" {...metal} />
          <ellipse cx="120" cy="112" rx="12" ry="4.4" {...metal} />
          <path d="M116 112h8" stroke={c.ink} strokeOpacity={0.25} strokeWidth=".8" />
          {/* The broken filament, glowing where it snapped. */}
          <path d="M120 119v5l-2.5 3M120 145v-8l2.5-3.5" stroke={c.ink} strokeWidth="1" />
          <circle cx="120" cy="130" r="5" className="gx-ie-zap" fill={c.accent} fillOpacity={0.6} filter={glow} />
          <Bolt d="M117.5 127l2 2-1 2 3 1.5" c={c} glow={glow} i={0} width={2} />
          <Bolt d="M122.5 133.5l-2-1.5 1-2" c={c} glow={glow} i={2} width={2} />
        </g>
      </g>
    </>
  );
}

/* ── socket: a plug pulled out of a socket built into the page ─────────────────── */

// Socket face, flat on the page plane around (120, 110); the prong holes land at
// (115.4, 158.6) and (124.6, 153.4) on screen.
const WALL_PLATE = "M104 96h32a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4h-32a4 4 0 0 1-4-4v-20a4 4 0 0 1 4-4Z";
const HOLES = "M112.5 106.5h3v7h-3ZM124.5 106.5h3v7h-3Z";
const PLUG_CORD = "M117 124C117 110 134 106 140 92";

function WallSocket({ c, glow }: ArtProps) {
  const face = { stroke: c.ink, strokeOpacity: 0.7, strokeWidth: 1 };
  return (
    <>
      <g transform={iso(LOW, K)}>
        <path d={WALL_PLATE} fill={c.surface} {...face} />
        <path d="M107 99h26a3 3 0 0 1 3 3v16" stroke={c.ink} strokeOpacity={0.25} strokeWidth=".5" />
        <path d={HOLES} className="gx-ie-zap" fill={c.accent} fillOpacity={0.6} filter={glow} />
        <path d={HOLES} fill={c.surface} stroke={c.accent} strokeWidth=".6" />
      </g>
      <g className="gx-ie-emerge" style={lift(16)}>
        <g className="gx-ie-hv" style={hover(0, 4)}>
          {/* Cord rising out of frame. */}
          <path d={PLUG_CORD} stroke={c.ink} strokeOpacity={0.7} strokeWidth="2.6" />
          <path d={PLUG_CORD} stroke={c.surface} strokeWidth="1" />
          {/* Plug body: top, front and side faces along the layout's long edge. */}
          <path d="M105.4 125.8 123.4 115.5 129 118.7 111 129Z" style={{ fill: c.raised }} {...face} />
          <path d="M111 145 129 134.7V118.7L111 129Z" fill={c.surface} {...face} />
          <path d="M105.4 125.8V141.8L111 145V129" style={{ fill: c.raised }} {...face} />
          <path d="M114 135l12-6.9M114 139l12-6.9" stroke={c.ink} strokeOpacity={0.25} strokeWidth=".5" />
          {/* Prongs pointing down at the holes. */}
          <path d="M115.5 142.4v6M124.5 137.3v6" stroke={c.ink} strokeWidth="1.8" />
        </g>
      </g>
      <g className="gx-ie-glow">
        <Bolt d="M115.5 149l-2 3 3 2-1.5 4" c={c} glow={glow} i={0} width={2.4} />
        <Bolt d="M124.5 144l2 3-3 2 1 4" c={c} glow={glow} i={1} width={2.4} />
        <Bolt d="M118 150l3 1-1 3 3 1" c={c} glow={glow} i={3} width={2} />
      </g>
    </>
  );
}

/* ── strike: a lightning bolt cracking the screen ──────────────────────────────── */

const STRIKE = "M132 92l-7 20 7 1-9 20 6 1-9 22";
// Cracks spreading from the strike point, flat on the page plane.
const CRACKS = [
  "M120 110l-14-6-8 4-12-3-6 4",
  "M120 110l10-12 14-3 6-9",
  "M120 110l4 14 12 6 8 8",
  "M120 110l-8 12-14 4-6 10",
  "M106 104l-3-9M130 98l9 4M124 124l-6 10M112 122l6 8",
] as const;
const FLYING = ["M120 156l-9-5", "M120 156l10-6", "M120 156l-6 5", "M120 156l7 4"] as const;

function StruckScreen({ c, glow }: ArtProps) {
  return (
    <>
      <g transform={iso(LOW, K)}>
        <g className="gx-ie-crack" stroke={c.accent} strokeOpacity={0.5} strokeWidth="3" filter={glow}>
          <Strokes paths={CRACKS} from={1400} step={120} />
        </g>
        <g stroke={c.accent} strokeWidth=".9">
          <Strokes paths={CRACKS} from={1400} step={120} />
        </g>
      </g>
      <Pool c={c} glow={glow} cy={LOW} rx={16} />
      <ellipse cx="120" cy={LOW} rx="6" ry="3.4" className="gx-ie-zap" stroke={c.accent} strokeWidth=".8" />
      <g className="gx-ie-glow">
        <Bolt d={STRIKE} c={c} glow={glow} i={0} width={4} />
        {FLYING.map((d, i) => (
          <path
            key={d}
            d={d}
            className="gx-ie-zap"
            style={zap(i)}
            stroke={c.accent}
            strokeWidth=".8"
            strokeDasharray="1.5 2"
          />
        ))}
      </g>
    </>
  );
}

/* ── glitch: a voxel ERROR wall standing on the layout, glitching ──────────────── */

// ERROR in a 3×5 pixel font; each "1" becomes a cube in a wall standing on the page.
const PIXEL_FONT = {
  E: ["111", "100", "110", "100", "111"],
  R: ["110", "101", "110", "101", "101"],
  O: ["111", "101", "101", "101", "111"],
} as const;
const VOXEL = 4.6; // cell width along the page, and cell height on screen
const DEPTH = 4; // cube depth on the page plane
const WORD_W = 21 * VOXEL; // 5 letters × 3 cells, with 1.5-cell gaps

/** A page-plane point (centred on 120, 110) to screen, on the plane lifted to `cy`. */
function onPlane(x: number, y: number, cy: number) {
  const [dx, dy] = [(x - 120) * K, (y - 110) * K];
  return [120 + 0.7 * (dx + dy), cy + 0.4 * (dy - dx)] as const;
}
const poly = (pts: readonly (readonly [number, number])[]) =>
  `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`;

/** Every cube of ERROR standing on a base plane at `cy`, as its three visible faces,
    sorted back to front (low rows first, right to left) for painting. */
function voxels(cy: number) {
  const cells: [number, number][] = [];
  [..."ERROR"].forEach((ch, l) =>
    PIXEL_FONT[ch as keyof typeof PIXEL_FONT].forEach((row, r) =>
      [...row].forEach((bit, col) => {
        if (bit === "1") cells.push([l * 4.5 + col, r]);
      }),
    ),
  );
  const x0 = 120 - WORD_W / 2;
  const [ya, yb] = [110 - DEPTH / 2, 110 + DEPTH / 2];
  const p = (x: number, y: number, z: number) => {
    const [sx, sy] = onPlane(x, y, cy);
    return [sx, sy - z] as const;
  };
  return cells
    .sort((a, b) => b[1] - a[1] || b[0] - a[0])
    .map(([col, r]) => {
      const [xa, xb] = [x0 + col * VOXEL, x0 + (col + 1) * VOXEL];
      const [z0, z1] = [(4 - r) * VOXEL, (5 - r) * VOXEL];
      return {
        key: `${col}-${r}`,
        front: poly([p(xa, yb, z0), p(xb, yb, z0), p(xb, yb, z1), p(xa, yb, z1)]),
        top: poly([p(xa, ya, z1), p(xb, ya, z1), p(xb, yb, z1), p(xa, yb, z1)]),
        side: poly([p(xa, ya, z0), p(xa, yb, z0), p(xa, yb, z1), p(xa, ya, z1)]),
      };
    });
}

const CUBES = voxels(146); // the word stands just above the page
const FACES = CUBES.map((v) => v.front).join("");
// The word's footprint, cast as a glow on the page.
const SHADOW = poly([
  onPlane(120 - WORD_W / 2, 104, LOW),
  onPlane(120 + WORD_W / 2, 104, LOW),
  onPlane(120 + WORD_W / 2, 118, LOW),
  onPlane(120 - WORD_W / 2, 118, LOW),
]);
// Loose "broken pixels" hovering above the word: [screen x, screen y, flicker index].
const STRAY = [
  [158, 100, 1],
  [84, 126, 3],
  [136, 96, 5],
] as const;
// One small loose cube around (0, 0): side, front and top faces.
const STRAY_CUBE = ["M0 2.2-3.8 0V4L0 6.2Z", "M0 2.2 3.8 0V4L0 6.2Z", "M0-2.2 3.8 0 0 2.2-3.8 0Z"] as const;

function GlitchError({ c, glow }: ArtProps) {
  return (
    <>
      <path d={SHADOW} className="gx-ie-glow" fill={c.accent} fillOpacity={0.3} filter={glow} />
      <g className="gx-ie-hv" style={hover(0, -6)}>
        <g className="gx-ie-emerge" style={lift(20)}>
          <g className="gx-ie-glitch">
            <path d={FACES} className="gx-ie-glow" fill={c.accent} fillOpacity={0.6} filter={glow} />
            {CUBES.map((v) => (
              <g key={v.key} stroke={c.surface} strokeWidth=".35">
                <path d={v.side} fill={c.accent} fillOpacity={0.3} />
                <path d={v.top} fill={c.accent} fillOpacity={0.6} />
                <path d={v.front} fill={c.accent} />
              </g>
            ))}
            {/* A thin light edge on the letter faces, like lit pixels. */}
            <path d={FACES} stroke={c.ink} strokeOpacity={0.4} strokeWidth=".3" />
          </g>
          {/* Offset colour and light outlines of the pixels flash in for a moment. */}
          <g className="gx-ie-copy">
            <path d={FACES} transform="translate(-2.5 0)" stroke={c.glitch} strokeWidth=".8" />
          </g>
          <g className="gx-ie-copy" style={{ animationDelay: "-.08s" }}>
            <path d={FACES} transform="translate(2 1)" fill={c.ink} fillOpacity={0.1} stroke={c.ink} strokeOpacity={0.7} strokeWidth=".5" />
          </g>
          {STRAY.map(([x, y, i]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <g className="gx-ie-zap" style={zap(i)}>
                <path d={STRAY_CUBE[0]} fill={c.accent} fillOpacity={0.3} />
                <path d={STRAY_CUBE[1]} fill={c.accent} />
                <path d={STRAY_CUBE[2]} fill={c.accent} fillOpacity={0.6} />
              </g>
            </g>
          ))}
        </g>
      </g>
    </>
  );
}

const SCENES: Record<IsometricErrorVariant, (props: ArtProps) => React.ReactNode> = {
  plug: FloatingPlug,
  cable: CutCable,
  fuse: BlownFuse,
  socket: WallSocket,
  strike: StruckScreen,
  glitch: GlitchError,
};

export function IsometricError({
  variant = "glitch",
  accent = "#f87171",
  ink = "#e5e7eb",
  glitch = "#60a5fa",
  surface = "#0a0a0c",
  animated = true,
  interactive = true,
  label = "Error, something went wrong",
  className = "",
}: IsometricErrorProps) {
  const uid = `gx-ie-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const glow = `url(#${uid}-glow)`;
  const c: Palette = { accent, ink, glitch, surface, raised: `color-mix(in srgb, ${ink} 8%, ${surface})` };
  const Scene = SCENES[variant];
  return (
    <div
      className={`gx-ie group w-full max-w-sm ${className}`}
      data-animated={animated ? "true" : "false"}
      data-interactive={interactive ? "true" : "false"}
    >
      <style>{css}</style>
      <svg
        role="img"
        aria-label={label}
        viewBox="36 90 168 112"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="gx-ie-rise block w-full overflow-visible"
      >
        <defs>
          <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        {/* The isometric page layout, gone red. */}
        <g transform={iso(LOW, K)}>
          <path
            d="M120 90h54v32h-54ZM66 128h32v6h-32ZM104 128h32v6h-32ZM140 128h32v6h-32Z"
            className="gx-ie-late"
            fill={accent}
            fillOpacity={0.1}
          />
          <path d="M66 112h18v6h-18ZM66 82h6v4h-6Z" className="gx-ie-late" fill={accent} />
          <path d={FRAME} style={{ fill: c.raised }} fillOpacity={0.8} stroke={ink} strokeOpacity={0.7} strokeWidth="1.2" />
          <g stroke={ink} strokeOpacity={0.45} strokeWidth=".8">
            <Strokes paths={SCREEN} from={200} step={140} />
          </g>
          <g stroke={ink} strokeOpacity={0.25} strokeWidth=".7" strokeDasharray="2 3">
            <path d={DIMENSIONS} />
          </g>
          {variant === "glitch" ? (
            <EdgeFault c={c} glow={glow} />
          ) : (
            // A slow light running around the screen's edge.
            <g className="gx-ie-glow">
              <path d={FRAME} pathLength={1} className="gx-ie-neon" stroke={accent} strokeOpacity={0.5} strokeWidth="5" filter={glow} />
              <path d={FRAME} pathLength={1} className="gx-ie-neon" stroke={accent} strokeOpacity={0.4} strokeWidth="1" />
            </g>
          )}
        </g>
        <Scene c={c} glow={glow} uid={uid} />
      </svg>
    </div>
  );
}

export default IsometricError;
