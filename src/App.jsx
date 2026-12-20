import { useEffect, useRef, useState } from "react";

/* ---------- Images ----------
   Swap these URLs for your own photos (put files in /public and use "/photo.jpg").
   If an image fails to load, a warm gradient placeholder is shown instead. */
const u = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  hero: u("photo-1618221195710-dd6b41faaea6", 1200),
  niche: u("photo-1600210492486-724fe5c67fb0", 1000),
  villa: u("photo-1600585154340-be6161a56a0c"),
  courtyard: u("photo-1600607687939-ce8a6c25118c"),
  pavilion: u("photo-1613490493576-7fde63acd811"),
  apartment: u("photo-1600566753190-17f0baa2a6c3"),
  stone: u("photo-1615529182904-14819c35db37", 700),
  plaster: u("photo-1600585152220-90363fe7e115", 700),
  timber: u("photo-1595428774223-ef52624120d2", 700),
  linen: u("photo-1555041469-a586c61ea9bc", 700),
  journal1: u("photo-1600210491892-03d54c0aaf87", 700),
  journal2: u("photo-1618219908412-a29a1bb7b86e", 700),
  journal3: u("photo-1600566752355-35792bedcfea", 700),
};

/* ---------- Hooks & helpers ---------- */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--delay": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

function Photo({ src, alt, className = "", imgClass = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`overflow-hidden bg-linear-to-br from-sand to-stone ${className}`}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClass}`}
        />
      )}
    </div>
  );
}

/* ---------- Data ---------- */
const NAV = [
  ["Selected Projects", "#projects"],
  ["Philosophy", "#philosophy"],
  ["The Studio", "#studio"],
  ["Journal", "#journal"],
  ["Contact", "#contact"],
];

const PROJECTS = [
  { title: "Villa Sol, Ibiza", note: "Terraces and a pool framed by timber pergolas.", meta: "Residential, 2024", img: IMG.villa, arch: true },
  { title: "Casa Olivo, Jaipur", note: "A courtyard home in sandstone and clay plaster.", meta: "Residential, 2023", img: IMG.courtyard, arch: true },
  { title: "The Coastal Pavilion, Mallorca", note: "Sunlit stone and timber beside the sea.", meta: "Hospitality, 2024", img: IMG.pavilion, arch: false },
  { title: "Apartment No. 04, Athens", note: "A refined urban apartment with soft arches.", meta: "Residential, 2022", img: IMG.apartment, arch: false },
];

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

const POSTS = [
  { title: "How the light moves through plaster", img: IMG.journal1 },
  { title: "The art of slow living, indoors", img: IMG.journal2 },
  { title: "Sourcing fine stone in the Mediterranean", img: IMG.journal3 },
];

/* ---------- Sections ---------- */
function Banner() {
  return (
    <div className="bg-sand text-center text-[11px] tracking-wide text-muted py-2 px-4">
      Architecture and spatial design. Now accepting commissions for 2027.
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-cream/85 backdrop-blur-md shadow-[0_1px_0_rgba(43,38,34,0.08)]" : "bg-cream"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <a href="#top" className="font-serif text-xl tracking-wide">Tarang Interiors</a>

        <ul className="hidden gap-8 text-[13px] text-muted md:flex">
          {NAV.map(([label, href]) => (
            <li key={label}>
              <a href={href} className="link-draw transition-colors hover:text-ink">{label}</a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full border border-ink/25 px-4 py-2 text-[13px] transition-all duration-300 hover:bg-ink hover:text-cream md:inline-block"
        >
          Book a consultation
        </a>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span className={`h-px w-6 bg-ink transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-ink transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </nav>

      <div className={`grid overflow-hidden transition-all duration-500 md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <ul className="min-h-0 overflow-hidden px-6 text-sm text-muted">
          {NAV.map(([label, href]) => (
            <li key={label} className="border-t border-ink/10 py-3">
              <a href={href} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
      <div>
        <h1 className="animate-fade-up font-serif text-5xl leading-[1.05] md:text-6xl">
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
          <a href="#studio" className="rounded-full border border-ink/25 px-6 py-3 text-[13px] transition-all duration-300 hover:-translate-y-0.5 hover:border-ink">
            Read our story
          </a>
        </div>
      </div>

      <div className="animate-fade-in [animation-delay:300ms]">
        <div className="animate-float">
          <Photo
            src={IMG.hero}
            alt="Sunlit living room with an arched alcove and a potted olive tree"
            className="animate-arch-in mx-auto aspect-[4/5] w-full max-w-md rounded-t-[999px] [animation-delay:300ms]"
            imgClass="scale-110 transition-transform duration-[2500ms] hover:scale-100"
          />
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  const swatches = [
    ["Limestone", "#e6dccb"],
    ["Lime wash", "#ddd6c8"],
    ["Organic linen", "#d6cbb8"],
    ["Terracotta", "#c47c60"],
    ["Oak", "#b98d55"],
  ];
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
            {swatches.map(([name, color], i) => (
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

function Projects() {
  return (
    <section id="projects" className="bg-sand/70">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="text-center">
          <h2 className="font-serif text-4xl">Selected spaces</h2>
          <p className="mt-3 text-sm text-muted">Residential and hospitality commissions across the Mediterranean and beyond</p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <article className="group h-full rounded-2xl border border-ink/10 bg-cream p-3 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-ink/10">
                <Photo
                  src={p.img}
                  alt={p.title}
                  className={`aspect-[3/4] ${p.arch ? "rounded-t-[999px] rounded-b-xl" : "rounded-xl"}`}
                  imgClass="transition-transform duration-700 group-hover:scale-110"
                />
                <div className="px-1 pb-2 pt-4">
                  <h3 className="font-serif text-lg leading-snug">{p.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{p.note}</p>
                  <p className="mt-3 text-[11px] text-muted">{p.meta}</p>
                  <a href="#projects" className="mt-3 inline-flex items-center gap-1 text-xs text-clay-deep">
                    <span className="link-draw">Explore project</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1fr_1.4fr]">
      <Reveal>
        <h2 className="font-serif text-4xl leading-tight">The studio: honest materials and artisanal hands</h2>
        <p className="mt-6 max-w-sm leading-relaxed text-muted">
          We work with a small circle of stonemasons, carpenters and weavers. Their hands set the pace,
          and the imperfections they leave are what make a room feel lived in.
        </p>
      </Reveal>

      <div className="grid gap-8 sm:grid-cols-[1.2fr_1fr]">
        <Reveal delay={100} className="grid grid-cols-2 gap-3">
          {[
            [IMG.stone, "Carved stone shelf", "aspect-[3/4]"],
            [IMG.plaster, "Sunlit plaster wall", "aspect-[3/4] mt-6"],
            [IMG.timber, "Oak cabinetry", "aspect-[3/4] -mt-6"],
            [IMG.linen, "Linen cushions on a chair", "aspect-[3/4]"],
          ].map(([src, alt, cls]) => (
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
  );
}

function Process() {
  const ref = useReveal();
  return (
    <section className="bg-sand/70">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="text-center">
          <h2 className="font-serif text-4xl">From intention to sanctuary</h2>
          <p className="mt-3 text-sm text-muted">Four stages, from first conversation to the day you move in</p>
        </Reveal>

        <div ref={ref} className="reveal relative mt-14 grid gap-10 md:grid-cols-4">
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
  );
}

function Journal() {
  return (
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
  );
}

function CTA() {
  return (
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
        <a
          href="mailto:hello@tarang-interiors.com"
          className="rounded-full border border-cream/60 px-6 py-3 text-[13px] text-cream transition-all duration-300 hover:bg-cream hover:text-clay-deep"
        >
          Begin a conversation
        </a>
      </Reveal>
    </section>
  );
}

function Footer() {
  const cols = [
    ["Studio", ["Philosophy", "Process", "Team", "Contact"]],
    ["Practice", ["Residential", "Hospitality", "Furniture"]],
    ["Archive", ["Projects", "Materials", "Press"]],
    ["Journal", ["Notes", "Support"]],
  ];
  return (
    <footer className="bg-sand/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_2fr]">
        <div>
          <p className="font-serif text-xl">Tarang Interiors</p>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted">
            Architecture and interior design studio shaping calm, light-filled spaces.
          </p>
          <p className="mt-5 text-xs text-muted">Agra · Mumbai · Milan</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {cols.map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-medium">{title}</h4>
              <ul className="mt-3 space-y-2 text-xs text-muted">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#top" className="link-draw transition-colors hover:text-ink">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-ink/10 py-5 text-center text-[11px] text-muted">
        © {new Date().getFullYear()} Tarang Interiors. All rights reserved.
      </div>
    </footer>
  );
}

/* ---------- App ---------- */
export default function App() {
  return (
    <>
      <Banner />
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Projects />
        <Studio />
        <Process />
        <Journal />
        <CTA />
      </main>
      <Footer />
    </>
  );
}