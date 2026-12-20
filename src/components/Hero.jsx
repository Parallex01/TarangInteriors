import Photo from "./Photo";
import { IMG } from "../data/images";

// Outline colors are hard-coded on purpose, so this file works even if index.css is out of date.
const FRAME = "#7a4e35"; // main outline
const LIGHT = "#d98f5f"; // light that travels around it
const GAP = 12.5; // gap between image and outline, in SVG units (image = 400 x 500)

// Arch path, offset `o` units outside the image.
const arch = (o) =>
  `M${-o},${500 + o} V200 A${200 + o},${200 + o} 0 0 1 ${400 + o},200 V${500 + o} Z`;

function ArchFrame() {
  return (
    <>
      {/* Main outline: a plain CSS border, always visible, perfectly concentric with the image */}
      <div
        aria-hidden
        className="pointer-events-none absolute z-20 rounded-t-[999px] border-2"
        style={{
          borderColor: FRAME,
          top: "-2.5%",
          bottom: "-2.5%",
          left: "-3.125%",
          right: "-3.125%",
        }}
      />

      {/* Light that travels around the outline (animated inside the SVG itself) */}
      <svg
        aria-hidden
        viewBox="-40 -40 480 580"
        className="pointer-events-none absolute z-30 overflow-visible"
        style={{ left: "-10%", top: "-8%", width: "120%", height: "116%" }}
      >
        <path
          d={arch(GAP)}
          pathLength="1"
          fill="none"
          stroke={LIGHT}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="0.08 0.92"
        >
          <animate attributeName="stroke-dashoffset" from="0" to="-1" dur="7s" repeatCount="indefinite" />
        </path>
      </svg>
    </>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-x-clip">
      {/* Soft background warmth */}
      <div aria-hidden className="pointer-events-none absolute -right-32 top-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-clay/15 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-16 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <h1 className="animate-fade-up font-serif text-4xl uppercase leading-[1.1] tracking-wide md:text-5xl">
            Sundrenched spaces of quiet luxury
          </h1>
          <p className="animate-fade-up mt-6 max-w-md leading-relaxed text-muted [animation-delay:200ms]">
            We design homes and hospitality interiors around natural light, curved forms and honest,
            handmade textures. Every room is made to feel calm the moment you walk in.
          </p>
          <div className="animate-fade-up mt-8 flex flex-wrap gap-3 [animation-delay:400ms]">
            <a href="#projects" className="rounded-full bg-ink px-6 py-3 text-[13px] text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-clay-deep">
              View selected spaces
            </a>
            <a href="#philosophy" className="rounded-full border border-ink/25 px-6 py-3 text-[13px] transition-all duration-300 hover:-translate-y-0.5 hover:border-ink">
              Read our story
            </a>
          </div>
        </div>

        <div className="animate-fade-in [animation-delay:300ms]">
          <div className="animate-float relative isolate mx-auto w-full max-w-md">
            <ArchFrame />

            <Photo
              src={IMG.hero}
              alt="Sunlit living room with an arched alcove and a potted olive tree"
              className="animate-arch-in relative z-10 aspect-[4/5] w-full rounded-t-[999px] [animation-delay:300ms]"
              imgClass="scale-110 transition-transform duration-[2500ms] hover:scale-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
