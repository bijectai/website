import { useState } from "react";
import type { CSSProperties } from "react";

// Where the team comes from: a row of institution marks. Each entry expects an
// optional logo at /logos/<file>.svg; until that file exists the name renders
// as a typographic wordmark instead, so the row is never half-empty.
//
// `scale` multiplies the row's base logo height. The marks disagree about how
// much of their box is artwork (a one-line wordmark is nearly all cap height,
// a stacked wordmark splits it over two lines, a circular seal spends most of
// its box on the ring), so these factors even out the optical weight.
const ORIGINS = [
  { name: "Cornell University", file: "cornell", scale: 0.8 },
  { name: "Indian Institute of Technology Madras", file: "iit-madras", scale: 0.9 },
  { name: "University of Chicago", file: "uchicago", scale: 1.25 },
  { name: "New York University", file: "nyu", scale: 0.85 },
  { name: "Ohio State University", file: "osu", scale: 0.9 },
];

function OriginMark({ name, file, scale }: { name: string; file: string; scale: number }) {
  // Keyed on load, not error: vercel.json rewrites every unmatched path to
  // index.html, so a missing logo answers 200 with HTML rather than 404.
  // Not lazy-loaded: a hidden lazy image never loads, so onLoad never fires.
  const [hasLogo, setHasLogo] = useState(false);

  return (
    <li className="about-origins-item">
      <img
        className="about-origins-logo"
        style={{ "--logo-scale": scale } as CSSProperties}
        src={`/logos/${file}.svg`}
        alt={name}
        hidden={!hasLogo}
        onLoad={() => setHasLogo(true)}
      />
      {!hasLogo && <span className="about-origins-name">{name}</span>}
    </li>
  );
}

export function Origins() {
  return (
    <div className="about-origins">
      <p className="about-origins-label">Brought to you by minds from</p>
      <ul className="about-origins-list">
        {ORIGINS.map((o) => (
          <OriginMark key={o.file} name={o.name} file={o.file} scale={o.scale} />
        ))}
      </ul>
    </div>
  );
}
