import { useMemo } from "react";

// Floating clay-colored stars, rising dust and soft orbs behind the whole page.
// Self-contained: its keyframes live in this file, so nothing else needs to change.

const CLAY = "#c4805f";
const STAR_PATH =
  "M12 0C12.8 7.2 16.8 11.2 24 12C16.8 12.8 12.8 16.8 12 24C11.2 16.8 7.2 12.8 0 12C7.2 11.2 11.2 7.2 12 0Z";

// Small seeded random generator so the layout is the same on every render.
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const css = `
@keyframes st-twinkle {
  0%, 100% { opacity: 0.15; transform: scale(0.65) rotate(0deg); }
  50%      { opacity: 0.95; transform: scale(1.15) rotate(35deg); }
}
@keyframes st-drift {
  0%, 100% { transform: translate(0, 0); }
  50%      { transform: translate(var(--dx), var(--dy)); }
}
@keyframes st-rise {
  0%   { transform: translateY(0) scale(0.6); opacity: 0; }
  15%  { opacity: 0.7; }
  85%  { opacity: 0.5; }
  100% { transform: translateY(-115vh) scale(1.1); opacity: 0; }
}
@keyframes st-orb {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%      { transform: translate(40px, -60px) scale(1.15); }
}
.st-layer { position: fixed; inset: 0; z-index: -10; overflow: hidden; pointer-events: none; }
@media (prefers-reduced-motion: reduce) {
  .st-layer * { animation: none !important; }
}
`;

export default function Stars() {
  const { stars, dust, orbs } = useMemo(() => {
    const r = rng(7);
    const stars = Array.from({ length: 15 }, () => ({
      left: r() * 100,
      top: r() * 100,
      size: 9 + r() * 17,
      twinkle: 3 + r() * 4,
      twinkleDelay: -r() * 6,
      drift: 9 + r() * 10,
      driftDelay: -r() * 10,
      dx: (r() - 0.5) * 40,
      dy: (r() - 0.5) * 60,
    }));
    const dust = Array.from({ length: 16 }, () => ({
      left: r() * 100,
      size: 2 + r() * 4,
      dur: 16 + r() * 18,
      delay: -r() * 30,
    }));
    const orbs = [
      { left: 8, top: 20, size: 320, dur: 22 },
      { left: 78, top: 55, size: 380, dur: 28 },
      { left: 35, top: 85, size: 300, dur: 25 },
    ];
    return { stars, dust, orbs };
  }, []);

  return (
    <div className="st-layer" aria-hidden="true">
      <style>{css}</style>

      {/* soft glowing orbs */}
      {orbs.map((o, i) => (
        <span
          key={`o${i}`}
          style={{
            position: "absolute",
            left: `${o.left}%`,
            top: `${o.top}%`,
            width: o.size,
            height: o.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${CLAY}33 0%, transparent 70%)`,
            filter: "blur(30px)",
            animation: `st-orb ${o.dur}s ease-in-out infinite`,
            animationDelay: `${-i * 7}s`,
          }}
        />
      ))}

      {/* rising dust */}
      {dust.map((d, i) => (
        <span
          key={`d${i}`}
          style={{
            position: "absolute",
            left: `${d.left}%`,
            bottom: -10,
            width: d.size,
            height: d.size,
            borderRadius: "50%",
            background: CLAY,
            opacity: 0,
            animation: `st-rise ${d.dur}s linear infinite`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}

      {/* twinkling, drifting stars */}
      {stars.map((s, i) => (
        <span
          key={`s${i}`}
          style={{
            position: "absolute",
            left: `${s.left}%`,
            top: `${s.top}%`,
            "--dx": `${s.dx}px`,
            "--dy": `${s.dy}px`,
            animation: `st-drift ${s.drift}s ease-in-out infinite`,
            animationDelay: `${s.driftDelay}s`,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width={s.size}
            height={s.size}
            style={{
              display: "block",
              color: CLAY,
              animation: `st-twinkle ${s.twinkle}s ease-in-out infinite`,
              animationDelay: `${s.twinkleDelay}s`,
            }}
          >
            <path d={STAR_PATH} fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
}
