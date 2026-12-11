"use client";

import * as React from "react";

/**
 * Isometric404 — a CAD-style exploded view for a 404 page: a wireframe web-page layout lying in
 * isometric view, with the 404 floating just above it.
 * The layout sketches itself in, the 404 emerges out of it and lights up, and a slow neon streak
 * runs around the screen's edge. Hover parts the layers (screen down, 404 up).
 * Variants: "wireframe" (hollow 3D outlined letters), "neon" (a pulsing neon-tube sign with a light
 * running through it) and "voxel" (an upright wall of pixel cubes that glitches now and then).
 * Zero dependencies · React + Tailwind · respects prefers-reduced-motion.
 */

export type Isometric404Variant = "wireframe" | "neon" | "voxel";

export type Isometric404Props = {
  /** How the 404 is drawn. Default "wireframe". */
  variant?: Isometric404Variant;
  /** Glow / highlight colour. Default "#3b82f6". */
  accent?: string;
  /** Line colour of the layout. Default "#e5e7eb". */
  ink?: string;
  /** Background colour, used for the screen fill and the hollow letter cut-outs. Default "#0a0a0c". */
  surface?: string;
  /** false = the same finished drawing with no motion. Default true. */
  animated?: boolean;
  /** Hover parts the layers. Default true. */
  interactive?: boolean;
  /** Accessible name of the drawing. Default "404, page not found". */
  label?: string;
  className?: string;
};

// Motion is opt-in per class under [data-animated="true"], so the resting style is the finished drawing.
const css = `
.gx-i4 .gx-i4-run{stroke-dasharray:.22 .78}
.gx-i4 .gx-i4-streak{stroke-dasharray:.08 .92}
.gx-i4 .gx-i4-copy{opacity:0}
.gx-i4 .gx-i4-down,.gx-i4 .gx-i4-up{transition:transform .4s cubic-bezier(.2,.8,.2,1)}
.gx-i4[data-interactive="true"]:hover .gx-i4-down{transform:translateY(4px)}
.gx-i4[data-interactive="true"]:hover .gx-i4-up{transform:translateY(-8px)}
.gx-i4[data-animated="true"] .gx-i4-rise{animation:gx-i4-rise 1s cubic-bezier(.2,.8,.2,1) both}
.gx-i4[data-animated="true"] .gx-i4-sketch{stroke-dasharray:1;animation:gx-i4-sketch 1.1s cubic-bezier(.22,1,.36,1) both}
.gx-i4[data-animated="true"] .gx-i4-fade{animation:gx-i4-fade 1s ease 1.6s both}
.gx-i4[data-animated="true"] .gx-i4-emerge{animation:gx-i4-emerge 1.4s cubic-bezier(.22,1,.36,1) 1.6s both}
.gx-i4[data-animated="true"] .gx-i4-glow{animation:gx-i4-glow .9s cubic-bezier(.22,1,.36,1) 3.3s both}
.gx-i4[data-animated="true"] .gx-i4-run{animation:gx-i4-run 6s linear infinite}
.gx-i4[data-animated="true"] .gx-i4-streak{animation:gx-i4-run 5s linear infinite}
.gx-i4[data-animated="true"] .gx-i4-pulse{animation:gx-i4-pulse 4s ease-in-out 4.2s infinite}
.gx-i4[data-animated="true"] .gx-i4-flicker{animation:gx-i4-flicker 9s linear 5s infinite}
.gx-i4[data-animated="true"] .gx-i4-glitch{animation:gx-i4-glitch 6s steps(1,end) 3.5s infinite}
.gx-i4[data-animated="true"] .gx-i4-copy{animation:gx-i4-copy 6s steps(1,end) 3.5s infinite}
.gx-i4[data-animated="true"] .gx-i4-bob{animation:gx-i4-bob 6s ease-in-out infinite}
@keyframes gx-i4-rise{from{opacity:0;transform:translateY(8px)}}
@keyframes gx-i4-sketch{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes gx-i4-fade{from{opacity:0;transform:translateY(10px)}}
@keyframes gx-i4-emerge{from{opacity:0;transform:translateY(var(--gx-i4-emerge,24px))}30%{opacity:1}}
@keyframes gx-i4-glow{from{opacity:0}}
@keyframes gx-i4-run{to{stroke-dashoffset:-1}}
@keyframes gx-i4-pulse{50%{opacity:.55}}
@keyframes gx-i4-flicker{0%,86%,100%{opacity:1}87%{opacity:.4}88%{opacity:1}89.5%{opacity:.6}90.5%{opacity:1}}
@keyframes gx-i4-glitch{0%,92%,100%{transform:translate(0,0)}93%{transform:translate(2px,0)}94.5%{transform:translate(-2px,1px)}96%{transform:translate(1px,-1px)}}
@keyframes gx-i4-copy{0%,92%,98%,100%{opacity:0;transform:translate(0,0)}93%{opacity:1;transform:translate(-3px,1px)}94.5%{opacity:.8;transform:translate(3px,-1px)}96%{opacity:1;transform:translate(-1.5px,0)}}
@keyframes gx-i4-bob{50%{transform:translateY(-1.6px)}}
@media (prefers-reduced-motion:reduce){.gx-i4 *{animation:none!important;transition:none!important}}
`;

// One page sheet, drawn flat around (120, 110), then laid down in isometric view.
const FRAME = "M60 70H180V150H60Z";
const iso = (cy: number, k = 1) =>
  `translate(120 ${cy}) matrix(.7 -.4 .7 .4 0 0) scale(${k}) translate(-120 -110)`;

// The screen as a detailed wireframe: browser bar, nav, hero, image, three cards.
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

// The 404 as single strokes (drawn in 0–200 space, scaled onto the sheet).
const DIGITS = [
  "M66 34L44 70H80M68 34V88",
  "M100 34C86 34 87 50 87 61C87 72 86 88 100 88C114 88 113 72 113 61C113 50 114 34 100 34Z",
  "M144 34L122 70H158M146 34V88",
] as const;
const DIGIT_SPACE = "translate(120 110) scale(.65) translate(-101 -61)";

const LOW = 156; // the screen's plane
const TOP = 128; // the floating 404's plane
const K = 1.1;
const H = 6; // block height of the 3D letters

/** A page-plane point (centred on 120, 110) to screen, on the plane lifted to `cy`. */
function onPlane(x: number, y: number, cy: number) {
  const [dx, dy] = [(x - 120) * K, (y - 110) * K];
  return [120 + 0.7 * (dx + dy), cy + 0.4 * (dy - dx)] as const;
}
const poly = (pts: readonly (readonly [number, number])[]) =>
  `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`;

// Vertical edges of the 3D letters, at their corners and ends (digit space).
const EDGES = [
  [66, 31], [41, 70], [83, 70], [68, 91],
  [100, 31], [84, 61], [116, 61], [100, 91],
  [144, 31], [119, 70], [161, 70], [146, 91],
]
  .map(([px, py]) => {
    const [x, y] = onPlane(120 + (px - 101) * 0.65, 110 + (py - 61) * 0.65, TOP);
    return `M${x.toFixed(1)} ${y.toFixed(1)}v${H}`;
  })
  .join("");
// Dashed drop lines from the 404's box corners down to the screen.
const DROPS = (
  [
    [-42, 8.6],
    [15, -24],
    [42, -8.6],
    [-15, 24],
  ] as const
)
  .map(([x, y]) => `M${120 + x} ${TOP + y + 7}V${LOW + y}`)
  .join("");

// 404 in a 3×5 pixel font; each "1" becomes a cube in a wall standing on the page.
const PIXEL_FONT = {
  "4": ["101", "101", "111", "001", "001"],
  "0": ["111", "101", "101", "101", "111"],
} as const;
const VOXEL = 5.4; // cell width along the page, and cell height on screen
const DEPTH = 4.4; // cube depth on the page plane
const WORD_W = 12 * VOXEL; // 3 letters × 3 cells, with 1.5-cell gaps
const WALL_BASE = 146; // the wall stands just above the page

/** Every cube of the 404 wall as its three visible faces, sorted back to front for painting. */
function voxels(cy: number) {
  const cells: [number, number][] = [];
  [..."404"].forEach((ch, l) =>
    PIXEL_FONT[ch as keyof typeof PIXEL_FONT].forEach((row, r) =>
      [...row].forEach((bit, c) => {
        if (bit === "1") cells.push([l * 4.5 + c, r]);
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
    .map(([c, r]) => {
      const [xa, xb] = [x0 + c * VOXEL, x0 + (c + 1) * VOXEL];
      const [z0, z1] = [(4 - r) * VOXEL, (5 - r) * VOXEL];
      return {
        key: `${c}-${r}`,
        front: poly([p(xa, yb, z0), p(xb, yb, z0), p(xb, yb, z1), p(xa, yb, z1)]),
        top: poly([p(xa, ya, z1), p(xb, ya, z1), p(xb, yb, z1), p(xa, yb, z1)]),
        side: poly([p(xa, ya, z0), p(xa, yb, z0), p(xa, yb, z1), p(xa, ya, z1)]),
      };
    });
}
const CUBES = voxels(WALL_BASE);
const CUBE_FRONTS = CUBES.map((v) => v.front).join("");
// The wall's footprint, cast as a glow on the page.
const WALL_SHADOW = poly([
  onPlane(120 - WORD_W / 2, 104, LOW),
  onPlane(120 + WORD_W / 2, 104, LOW),
  onPlane(120 + WORD_W / 2, 118, LOW),
  onPlane(120 - WORD_W / 2, 118, LOW),
]);
// Loose pixel cubes floating near the wall: [screen x, screen y].
const STRAY = [
  [160, 100],
  [82, 124],
  [140, 92],
] as const;
// One small loose cube drawn around (0, 0): left, right and top faces.
const STRAY_CUBE = ["M0 2.2-3.8 0V4L0 6.2Z", "M0 2.2 3.8 0V4L0 6.2Z", "M0-2.2 3.8 0 0 2.2-3.8 0Z"] as const;

/** The 404 strokes in digit space; stroke props are inherited from the parent group. */
function Digits({ pathLength, className }: { pathLength?: number; className?: string }) {
  return (
    <g transform={DIGIT_SPACE}>
      {DIGITS.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={pathLength}
          className={className}
          style={className ? { animationDelay: `${-i * 1.6}s` } : undefined}
        />
      ))}
    </g>
  );
}

/** Paths that draw themselves in one after another. Paths need pathLength=1. */
function Strokes({ paths, from, step }: { paths: readonly string[]; from: number; step: number }) {
  return paths.map((d, i) => (
    <path
      key={d}
      d={d}
      pathLength={1}
      className="gx-i4-sketch"
      style={{ animationDelay: `${from + i * step}ms` }}
    />
  ));
}

export function Isometric404({
  variant = "wireframe",
  accent = "#3b82f6",
  ink = "#e5e7eb",
  surface = "#0a0a0c",
  animated = true,
  interactive = true,
  label = "404, page not found",
  className = "",
}: Isometric404Props) {
  const glowId = `gx-i4-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const glow = `url(#${glowId})`;
  const emerge = (lift: number) => ({ "--gx-i4-emerge": `${lift}px` }) as React.CSSProperties;

  return (
    <div
      className={`gx-i4 w-full max-w-sm ${className}`}
      data-animated={animated}
      data-interactive={interactive}
    >
      <style>{css}</style>
      <svg
        role="img"
        aria-label={label}
        viewBox="36 90 168 112"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="gx-i4-rise block w-full overflow-visible"
      >
        <defs>
          <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        {/* The screen layout lying in isometric view. */}
        <g className="gx-i4-down">
          <g transform={iso(LOW, K)}>
            {/* Flat UI fills: image, card headers, button and logo. */}
            <path
              d="M120 90h54v32h-54ZM66 128h32v6h-32ZM104 128h32v6h-32ZM140 128h32v6h-32Z"
              className="gx-i4-fade"
              fill={accent}
              fillOpacity={0.1}
            />
            <path d="M66 112h18v6h-18ZM66 82h6v4h-6Z" className="gx-i4-fade" fill={accent} />
            <path d={FRAME} fill={surface} fillOpacity={0.8} stroke={ink} strokeOpacity={0.7} strokeWidth={1.2} />
            <g stroke={ink} strokeOpacity={0.45} strokeWidth={0.8}>
              <Strokes paths={SCREEN} from={200} step={140} />
            </g>
            <path d={DIMENSIONS} stroke={ink} strokeOpacity={0.3} strokeWidth={0.7} strokeDasharray="2 3" />
            {/* A faint, slow neon streak running around the screen's edge. */}
            <g className="gx-i4-glow">
              <path
                d={FRAME}
                pathLength={1}
                className="gx-i4-run"
                stroke={accent}
                strokeOpacity={0.4}
                strokeWidth={5}
                filter={glow}
              />
              <path d={FRAME} pathLength={1} className="gx-i4-run" stroke={accent} strokeOpacity={0.6} strokeWidth={1} />
            </g>
            {/* The 404's shadow / reflection on the screen. */}
            {variant !== "voxel" && (
              <g className="gx-i4-glow">
                <g
                  className={variant === "neon" ? "gx-i4-pulse" : undefined}
                  stroke={accent}
                  strokeOpacity={variant === "neon" ? 0.4 : 0.25}
                  strokeWidth={5}
                  filter={glow}
                >
                  <Digits />
                </g>
              </g>
            )}
          </g>
          {variant === "voxel" ? (
            <path d={WALL_SHADOW} className="gx-i4-glow" fill={accent} fillOpacity={0.3} filter={glow} />
          ) : (
            <path
              d={DROPS}
              className="gx-i4-glow"
              stroke={accent}
              strokeOpacity={0.5}
              strokeWidth={0.6}
              strokeDasharray="2 3"
            />
          )}
        </g>

        {/* The 404, floating above the layout. */}
        <g className="gx-i4-up">
          {variant === "wireframe" && (
            <g className="gx-i4-emerge" style={emerge(LOW - TOP)}>
              {/* Bottom face: the same hollow letters, dimmer, one block-height below. */}
              <g transform={`translate(0 ${H}) ${iso(TOP, K)}`}>
                <g stroke={accent} strokeOpacity={0.45} strokeWidth={7}>
                  <Digits />
                </g>
                <g stroke={surface} strokeWidth={4.4}>
                  <Digits />
                </g>
              </g>
              <path d={EDGES} stroke={accent} strokeOpacity={0.6} strokeWidth={0.6} />
              {/* Top face: hollow outlined letters with a still neon glow behind them. */}
              <g transform={iso(TOP, K)}>
                <g className="gx-i4-glow" stroke={accent} strokeOpacity={0.6} strokeWidth={9} filter={glow}>
                  <Digits />
                </g>
                <g stroke={accent} strokeWidth={7}>
                  <Digits />
                </g>
                <g stroke={surface} strokeWidth={4.4}>
                  <Digits />
                </g>
                <g transform={DIGIT_SPACE} stroke={accent} strokeOpacity={0.5} strokeWidth={0.8}>
                  <Strokes paths={DIGITS} from={1800} step={250} />
                </g>
              </g>
            </g>
          )}

          {variant === "neon" && (
            <g className="gx-i4-emerge" style={emerge(LOW - TOP)}>
              <g className="gx-i4-flicker">
                {/* The tube's dim backplate and mounting posts. */}
                <g transform={`translate(0 ${H}) ${iso(TOP, K)}`} stroke={accent} strokeOpacity={0.18} strokeWidth={2.6}>
                  <Digits />
                </g>
                <path d={EDGES} stroke={accent} strokeOpacity={0.35} strokeWidth={0.5} />
                <g transform={iso(TOP, K)}>
                  <g className="gx-i4-glow">
                    <g className="gx-i4-pulse" stroke={accent} strokeOpacity={0.85} strokeWidth={7} filter={glow}>
                      <Digits />
                    </g>
                  </g>
                  {/* The tube: a coloured glass line with a bright core. */}
                  <g transform={DIGIT_SPACE} stroke={accent} strokeWidth={2.8}>
                    <Strokes paths={DIGITS} from={1800} step={250} />
                  </g>
                  <g transform={DIGIT_SPACE} stroke={ink} strokeOpacity={0.85} strokeWidth={0.9}>
                    <Strokes paths={DIGITS} from={1800} step={250} />
                  </g>
                  {/* A light streak running slowly through the letters. */}
                  <g className="gx-i4-glow" stroke={ink} strokeWidth={1.8}>
                    <Digits pathLength={1} className="gx-i4-streak" />
                  </g>
                </g>
              </g>
            </g>
          )}

          {variant === "voxel" && (
            <g className="gx-i4-emerge" style={emerge(20)}>
              <g className="gx-i4-glitch">
                <path d={CUBE_FRONTS} className="gx-i4-glow" fill={accent} fillOpacity={0.6} filter={glow} />
                {CUBES.map((v) => (
                  <g key={v.key} stroke={surface} strokeWidth={0.35}>
                    <path d={v.side} fill={accent} fillOpacity={0.3} />
                    <path d={v.top} fill={accent} fillOpacity={0.6} />
                    <path d={v.front} fill={accent} />
                  </g>
                ))}
                {/* A thin light edge on the letter faces, like lit pixels. */}
                <path d={CUBE_FRONTS} stroke={ink} strokeOpacity={0.4} strokeWidth={0.3} />
              </g>
              {/* Glitch: offset outlines of the pixels flash in for a moment. */}
              <g className="gx-i4-copy">
                <path d={CUBE_FRONTS} transform="translate(-2.5 0)" stroke={accent} strokeWidth={0.8} />
              </g>
              <g className="gx-i4-copy" style={{ animationDelay: "3.42s" }}>
                <path
                  d={CUBE_FRONTS}
                  transform="translate(2 1)"
                  fill={ink}
                  fillOpacity={0.1}
                  stroke={ink}
                  strokeOpacity={0.7}
                  strokeWidth={0.5}
                />
              </g>
              {/* Loose pixel cubes drifting near the wall. */}
              {STRAY.map(([x, y], i) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                  <g className="gx-i4-bob" style={{ animationDelay: `${-i * 2}s` }}>
                    <path d={STRAY_CUBE[0]} fill={accent} fillOpacity={0.3} />
                    <path d={STRAY_CUBE[1]} fill={accent} />
                    <path d={STRAY_CUBE[2]} fill={accent} fillOpacity={0.6} />
                  </g>
                </g>
              ))}
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}

export default Isometric404;
