import { cn } from "@/lib/utils";

/**
 * Decorative animated network topology: a core router, distribution
 * switches and edge nodes, with "packets" travelling along the links.
 * Pure SVG + SMIL — no client JS. Packets are hidden for reduced motion.
 */

type Node = { id: string; x: number; y: number; tier: "core" | "dist" | "edge" };

const NODES: Node[] = [
  { id: "core", x: 600, y: 320, tier: "core" },
  { id: "d1", x: 360, y: 200, tier: "dist" },
  { id: "d2", x: 840, y: 200, tier: "dist" },
  { id: "d3", x: 360, y: 450, tier: "dist" },
  { id: "d4", x: 840, y: 450, tier: "dist" },
  { id: "e1", x: 150, y: 110, tier: "edge" },
  { id: "e2", x: 170, y: 320, tier: "edge" },
  { id: "e3", x: 140, y: 540, tier: "edge" },
  { id: "e4", x: 1050, y: 100, tier: "edge" },
  { id: "e5", x: 1040, y: 320, tier: "edge" },
  { id: "e6", x: 1070, y: 550, tier: "edge" },
  { id: "e7", x: 600, y: 80, tier: "edge" },
  { id: "e8", x: 600, y: 590, tier: "edge" },
];

const LINKS: [string, string][] = [
  ["core", "d1"],
  ["core", "d2"],
  ["core", "d3"],
  ["core", "d4"],
  ["core", "e7"],
  ["core", "e8"],
  ["d1", "d2"],
  ["d3", "d4"],
  ["d1", "d3"],
  ["d2", "d4"],
  ["d1", "e1"],
  ["d1", "e2"],
  ["d3", "e2"],
  ["d3", "e3"],
  ["d2", "e4"],
  ["d2", "e5"],
  ["d4", "e5"],
  ["d4", "e6"],
];

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

export function NetworkBackdrop({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none text-brand", className)}
    >
      <defs>
        <radialGradient id="net-node-glow">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.55" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* links */}
      <g stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.2">
        {LINKS.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={byId[a].x} y1={byId[a].y} x2={byId[b].x} y2={byId[b].y} />
        ))}
      </g>

      {/* packets */}
      <g className="net-packet" fill="currentColor">
        {LINKS.map(([a, b], i) => {
          const from = byId[a];
          const to = byId[b];
          const reverse = i % 3 === 0;
          const path = reverse
            ? `M${to.x},${to.y} L${from.x},${from.y}`
            : `M${from.x},${from.y} L${to.x},${to.y}`;
          const dur = 2.6 + ((i * 7) % 5) * 0.7;
          return (
            <circle key={`p-${a}-${b}`} r="3" opacity="0">
              <animateMotion
                path={path}
                dur={`${dur}s`}
                begin={`${(i * 0.45) % 4}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0;0.9;0.9;0"
                keyTimes="0;0.1;0.85;1"
                dur={`${dur}s`}
                begin={`${(i * 0.45) % 4}s`}
                repeatCount="indefinite"
              />
            </circle>
          );
        })}
      </g>

      {/* nodes */}
      {NODES.map((n, i) => {
        const r = n.tier === "core" ? 9 : n.tier === "dist" ? 6 : 4;
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={r * 4} fill="url(#net-node-glow)" opacity="0.5">
              <animate
                attributeName="opacity"
                values="0.25;0.6;0.25"
                dur={`${3 + (i % 4)}s`}
                repeatCount="indefinite"
              />
            </circle>
            <circle
              cx={n.x}
              cy={n.y}
              r={r}
              fill="var(--background)"
              stroke="currentColor"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <circle cx={n.x} cy={n.y} r={r / 2.4} fill="currentColor" fillOpacity="0.7" />
          </g>
        );
      })}
    </svg>
  );
}
