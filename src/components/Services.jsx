// Studio materials + the four-step design process.
import Reveal, { useReveal } from "./Reveal";
import Photo from "./Photo";
import { IMG } from "../data/images";

const MATERIALS = [
  { name: "Stone & Plaster", text: "Limestone, lime plaster and honed travertine, finished by hand so every wall holds the light differently." },
  { name: "Reclaimed Timber", text: "Salvaged oak and teak, oiled rather than lacquered, so the grain and age stay visible." },
  { name: "Woven Linens", text: "Loom-made linen and wool from small workshops, chosen for how they drape and wear." },
];

const STEPS = [
  { name: "Dialogue", text: "We learn how you live, what you keep, and what you want to feel at home." },
  { name: "Architecture & Flow", text: "Plans, sightlines and light studies that shape how each room is used." },
  { name: "Curation & Craft", text: "Materials, furniture and artisans selected and commissioned for the space." },
  { name: "Handover", text: "A finished, styled home, ready to live in." },
];

const GALLERY = [
  [IMG.stone, "Carved stone shelf", "aspect-[3/4]"],
  [IMG.plaster, "Sunlit plaster wall", "aspect-[3/4] mt-6"],
  [IMG.timber, "Oak cabinetry", "aspect-[3/4] -mt-6"],
  [IMG.linen, "Linen cushions on a chair", "aspect-[3/4]"],
];

export default function Services() {
  const processRef = useReveal();

  return (
    <>
      <section id="services" className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 className="font-serif text-4xl leading-tight">The studio: honest materials and artisanal hands</h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted">
            We work with a small circle of stonemasons, carpenters and weavers. Their hands set the pace,
            and the imperfections they leave are what make a room feel lived in.
          </p>
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-[1.2fr_1fr]">
          <Reveal delay={100} className="grid grid-cols-2 gap-3">
            {GALLERY.map(([src, alt, cls]) => (
              <Photo key={alt} src={src} alt={alt} className={`rounded-xl ${cls}`} imgClass="transition-transform duration-700 hover:scale-110" />
            ))}
          </Reveal>

          <ul className="space-y-6">
            {MATERIALS.map((m, i) => (
              <Reveal as="li" key={m.name} delay={200 + i * 120}>
                <h3 className="font-serif text-lg">{m.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{m.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sand/70">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal className="text-center">
            <h2 className="font-serif text-4xl">From intention to sanctuary</h2>
            <p className="mt-3 text-sm text-muted">Four stages, from first conversation to the day you move in</p>
          </Reveal>

          <div ref={processRef} className="reveal relative mt-14 grid gap-10 md:grid-cols-4">
            <div className="line-draw absolute left-[12%] right-[12%] top-4 hidden h-px bg-clay/50 md:block" />
            {STEPS.map((s, i) => (
              <div key={s.name} className="relative text-center">
                <span className="relative mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-sand font-serif text-lg text-clay-deep">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-serif text-xl">{s.name}</h3>
                <p className="mx-auto mt-2 max-w-[200px] text-xs leading-relaxed text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
