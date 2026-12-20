import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import Photo from "./Photo";
import { IMG } from "../data/images";

const PROJECTS = [
  { title: "Villa Sol, Ibiza", note: "Terraces and a pool framed by timber pergolas.", meta: "Residential, 2024", img: IMG.villa },
  { title: "Casa Olivo, Jaipur", note: "A courtyard home in sandstone and clay plaster.", meta: "Residential, 2023", img: IMG.courtyard },
  { title: "The Coastal Pavilion, Mallorca", note: "Sunlit stone and timber beside the sea.", meta: "Hospitality, 2024", img: IMG.pavilion },
  { title: "Apartment No. 04, Athens", note: "A refined urban apartment with soft arches.", meta: "Residential, 2022", img: IMG.apartment },
  { title: "Haveli Noor, Udaipur", note: "A restored lakeside haveli turned boutique stay.", meta: "Hospitality, 2024", img: IMG.p5 },
  { title: "Maison Calme, Marrakech", note: "Tadelakt walls, a shaded patio and a quiet plunge pool.", meta: "Residential, 2023", img: IMG.p6 },
  { title: "Terrace House, Lisbon", note: "Tiled floors and a rooftop terrace above the river.", meta: "Residential, 2023", img: IMG.p7 },
  { title: "Sand & Salt Retreat, Goa", note: "Open-air suites in lime plaster and reclaimed teak.", meta: "Hospitality, 2022", img: IMG.p8 },
  { title: "Studio Amara, Mumbai", note: "A compact city home made calm with built-in joinery.", meta: "Residential, 2022", img: IMG.p9 },
  { title: "Villa Tramonto, Amalfi", note: "A cliffside villa arranged around the evening light.", meta: "Residential, 2021", img: IMG.p10 },
];

const AUTOPLAY_MS = 4500;
// Five cards are visible: the center one and two on each side.
// X = distance from center as % of card width, SCALE = size of each position.
const X = [0, 68, 118];
const SCALE = [1, 0.86, 0.72];

// Shortest signed distance from the active card, wrapping around the list.
function offsetOf(i, active, n) {
  let d = i - active;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
}

function cardStyle(offset, jumped) {
  const abs = Math.abs(offset);
  const hidden = abs >= 3;
  const dir = offset < 0 ? -1 : 1;
  const x = hidden ? dir * 130 : dir * X[abs];
  const scale = hidden ? 0.6 : SCALE[abs];
  return {
    transform: `translate(-50%, -50%) translateX(${x}%) scale(${scale})`,
    zIndex: 30 - abs * 5,
    opacity: hidden ? 0 : 1,
    pointerEvents: hidden ? "none" : "auto",
    transition: jumped
      ? "none"
      : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease",
  };
}

export default function Project() {
  const n = PROJECTS.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const prevOffsets = useRef(PROJECTS.map((_, i) => offsetOf(i, 0, n)));
  const dragStart = useRef(null);

  const go = (i) => setActive(((i % n) + n) % n);
  const next = () => go(active + 1);
  const prev = () => go(active - 1);

  // Autoplay
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [active, paused, n]);

  const offsets = PROJECTS.map((_, i) => offsetOf(i, active, n));
  // A card that wraps from one side to the other should snap, not sweep across.
  const jumps = offsets.map((o, i) => Math.abs(o - prevOffsets.current[i]) > 2);
  useEffect(() => {
    prevOffsets.current = offsets;
  });

  const onPointerDown = (e) => {
    dragStart.current = e.clientX;
    setPaused(true);
  };
  const onPointerUp = (e) => {
    if (dragStart.current !== null) {
      const dx = e.clientX - dragStart.current;
      if (dx < -50) next();
      else if (dx > 50) prev();
    }
    dragStart.current = null;
    setPaused(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  return (
    <section id="projects" className="bg-sand/70">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="text-center">
          <h2 className="font-serif text-4xl">Selected spaces</h2>
          <p className="mt-3 text-sm text-muted">Residential and hospitality commissions across the Mediterranean and beyond</p>
        </Reveal>

        <Reveal delay={150} className="mt-12">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Selected spaces"
            tabIndex={0}
            onKeyDown={onKeyDown}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              dragStart.current = null;
              setPaused(false);
            }}
            className="relative h-[340px] select-none overflow-hidden sm:h-[440px]"
            style={{ touchAction: "pan-y" }}
          >
            {PROJECTS.map((p, i) => {
              const abs = Math.abs(offsets[i]);
              const isActive = abs === 0;
              return (
                <article
                  key={p.title}
                  aria-hidden={!isActive}
                  onClick={() => !isActive && go(i)}
                  style={cardStyle(offsets[i], jumps[i])}
                  className={`absolute left-1/2 top-1/2 aspect-[3/4] w-[220px] overflow-hidden rounded-3xl shadow-xl shadow-ink/20 sm:w-[280px] ${
                    isActive ? "" : "cursor-pointer"
                  }`}
                >
                  <Photo
                    src={p.img}
                    alt={p.title}
                    className="absolute inset-0"
                    imgClass={`transition-transform duration-[1600ms] ${isActive ? "scale-105" : "scale-100"}`}
                  />

                  {/* shading: darker on side cards, text gradient on all */}
                  <div className={`absolute inset-0 bg-ink transition-opacity duration-700 ${isActive ? "opacity-0" : abs === 1 ? "opacity-25" : "opacity-45"}`} />
                  <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/10 to-transparent" />

                  <div className="absolute inset-x-0 top-0 p-5 text-cream">
                    <p className="text-xs text-cream/80">{p.meta}</p>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
                    <h3 className="font-serif text-xl leading-tight sm:text-2xl">{p.title}</h3>
                    <div
                      className={`grid transition-all duration-700 ${
                        isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="mt-2 text-xs leading-relaxed text-cream/85">{p.note}</p>
                        <a
                          href="#projects"
                          tabIndex={isActive ? 0 : -1}
                          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-clay px-4 py-2 text-xs text-cream transition-colors hover:bg-clay-deep"
                        >
                          Explore project <span aria-hidden>→</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* arrows + dots */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              aria-label="Previous project"
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 bg-cream text-ink transition-all duration-300 hover:-translate-x-0.5 hover:bg-ink hover:text-cream"
            >
              ←
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose a project">
              {PROJECTS.map((p, i) => (
                <button
                  key={p.title}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Show ${p.title}`}
                  onClick={() => go(i)}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    i === active ? "w-6 bg-clay-deep" : "w-2 bg-ink/25 hover:bg-ink/50"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Next project"
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 bg-cream text-ink transition-all duration-300 hover:translate-x-0.5 hover:bg-ink hover:text-cream"
            >
              →
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
