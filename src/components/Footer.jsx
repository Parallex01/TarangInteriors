import { Link } from "react-router-dom";

const COLS = [
  ["Studio", ["Philosophy", "Process", "Team", "Contact"]],
  ["Practice", ["Residential", "Hospitality", "Furniture"]],
  ["Archive", ["Projects", "Materials", "Press"]],
  ["Journal", ["Notes", "Support"]],
];

export default function Footer() {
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
          {COLS.map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-medium">{title}</h4>
              <ul className="mt-3 space-y-2 text-xs text-muted">
                {links.map((l) => (
                  <li key={l}>
                    <Link to="/#top" className="link-draw transition-colors hover:text-ink">{l}</Link>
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
