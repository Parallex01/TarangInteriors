// Journal preview + the "Let's shape your space" call-to-action.
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import Photo from "./Photo";
import { IMG } from "../data/images";

const POSTS = [
  { title: "How the light moves through plaster", img: IMG.journal1 },
  { title: "The art of slow living, indoors", img: IMG.journal2 },
  { title: "Sourcing fine stone in the Mediterranean", img: IMG.journal3 },
];

export default function Contact() {
  return (
    <>
      <section id="journal" className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-[1fr_2.4fr]">
        <Reveal>
          <h2 className="font-serif text-4xl leading-tight">Studio notes and insights</h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Short essays on design, materials and living well in warm climates.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-3">
          {POSTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <a href="#journal" className="group block overflow-hidden rounded-xl border border-ink/10 bg-cream transition-shadow duration-500 hover:shadow-lg hover:shadow-ink/10">
                <Photo src={p.img} alt={p.title} className="aspect-[4/3]" imgClass="transition-transform duration-700 group-hover:scale-110" />
                <p className="p-4 font-serif text-base leading-snug">{p.title}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-clay">
        <div
          aria-hidden
          className="animate-shimmer pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,0.14)_50%,transparent_70%)] bg-[length:200%_100%]"
        />
        <Reveal className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-4xl text-cream">Let’s shape your space</h2>
            <p className="mt-2 text-sm text-cream/80">Now accepting commissions for residential and boutique hospitality projects worldwide.</p>
          </div>
          <Link
            to="/book-consultation"
            className="rounded-full border border-cream/60 px-6 py-3 text-[13px] text-cream transition-all duration-300 hover:bg-cream hover:text-clay-deep"
          >
            Book a consultation
          </Link>
        </Reveal>
      </section>
    </>
  );
}
