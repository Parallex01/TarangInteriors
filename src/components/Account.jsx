// "About" section: the studio's design philosophy.
import Reveal from "./Reveal";
import Photo from "./Photo";
import { IMG } from "../data/images";

const SWATCHES = [
  ["Limestone", "#e6dccb"],
  ["Lime wash", "#ddd6c8"],
  ["Organic linen", "#d6cbb8"],
  ["Terracotta", "#c47c60"],
  ["Oak", "#b98d55"],
];

export default function Account() {
  return (
    <section id="philosophy" className="border-t border-ink/10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <Reveal>
          <h2 className="font-serif text-4xl leading-tight">
            Designing for stillness: spaces shaped by light, form and texture
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted">
            We start with how light enters a room across the day, then build form and material around it.
            Soft arches, thick plaster walls and a restrained palette let a space feel settled and
            unhurried, never staged.
          </p>
        </Reveal>

        <Reveal delay={150} className="grid grid-cols-[1.3fr_1fr] gap-4">
          <Photo src={IMG.niche} alt="Plaster niche with a stone bench and a vase" className="aspect-[4/5] rounded-2xl" imgClass="transition-transform duration-700 hover:scale-105" />
          <div className="grid grid-cols-2 content-start gap-3">
            {SWATCHES.map(([name, color], i) => (
              <div key={name} className={i % 2 ? "mt-4" : ""}>
                <div
                  className="aspect-square rounded-lg transition-transform duration-500 hover:-translate-y-1 hover:rotate-2"
                  style={{ background: color }}
                />
                <p className="mt-1.5 text-[10px] text-muted">{name}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
