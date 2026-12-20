import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const NAV = [
  ["About", "/#philosophy"],
  ["Projects", "/#projects"],
  ["Services", "/#services"],
  ["Contact", "/#contact"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-sand px-4 py-2 text-center text-[11px] tracking-wide text-muted">
        Architecture and spatial design. Now accepting commissions for 2027.
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-cream/85 shadow-[0_1px_0_rgba(43,38,34,0.08)] backdrop-blur-md" : "bg-cream"
        }`}
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-all duration-500 ${
            scrolled ? "py-3" : "py-5"
          }`}
        >
          <Link to="/" className="font-serif text-xl tracking-wide">Tarang Interiors</Link>

          <ul className="hidden gap-8 text-[13px] text-muted md:flex">
            {NAV.map(([label, to]) => (
              <li key={label}>
                <Link to={to} className="link-draw transition-colors hover:text-ink">{label}</Link>
              </li>
            ))}
          </ul>

          <Link
            to="/book-consultation"
            className="hidden rounded-full border border-ink/25 px-4 py-2 text-[13px] transition-all duration-300 hover:bg-ink hover:text-cream md:inline-block"
          >
            Book a consultation
          </Link>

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
            {NAV.map(([label, to]) => (
              <li key={label} className="border-t border-ink/10 py-3">
                <Link to={to} onClick={() => setOpen(false)}>{label}</Link>
              </li>
            ))}
            <li className="border-t border-ink/10 py-3">
              <Link to="/book-consultation" onClick={() => setOpen(false)} className="text-clay-deep">
                Book a consultation
              </Link>
            </li>
          </ul>
        </div>
      </header>
    </>
  );
}
