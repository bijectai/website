// Small line drawings for the landing page's scroll: boxes, hairlines,
// filled blocks and mono labels, no pictures. Every color is a class bound to
// a token (see "Schematics" in style.css), so the drawings follow the theme.
// All are decorative: the text beside each one carries the meaning.

/** Write it: a page of rule text with one value picked out as a parameter. */
export function SchemaWrite() {
  return (
    <svg className="sch" viewBox="0 0 240 112" aria-hidden="true">
      <rect className="ln" x="0.5" y="12.5" width="150" height="99" />
      <rect className="ink" x="0.5" y="0.5" width="58" height="14" />
      <text className="mono on-ink" x="8" y="11">ac-7</text>
      <line className="faint" x1="14" y1="32" x2="136" y2="32" />
      <line className="faint" x1="14" y1="46" x2="56" y2="46" />
      <rect className="green" x="60" y="43" width="22" height="6" />
      <line className="faint" x1="86" y1="46" x2="136" y2="46" />
      <line className="faint" x1="14" y1="60" x2="136" y2="60" />
      <line className="faint" x1="14" y1="74" x2="136" y2="74" />
      <line className="faint" x1="14" y1="88" x2="92" y2="88" />
      <line className="ln dash" x1="82" y1="46" x2="170" y2="46" />
      <text className="mono" x="176" y="49">max = 3</text>
    </svg>
  );
}

/** Formalize it: the page becomes a Lean block, and the translation is checked. */
export function SchemaFormalize() {
  return (
    <svg className="sch" viewBox="0 0 240 112" aria-hidden="true">
      <rect className="ln" x="0.5" y="20.5" width="70" height="72" />
      <line className="faint" x1="10" y1="36" x2="60" y2="36" />
      <line className="faint" x1="10" y1="48" x2="60" y2="48" />
      <line className="faint" x1="10" y1="60" x2="60" y2="60" />
      <line className="faint" x1="10" y1="72" x2="44" y2="72" />
      <line className="ln" x1="76" y1="56" x2="102" y2="56" />
      <path className="ink" d="M102 52 L110 56 L102 60 Z" />
      <rect className="ln" x="114.5" y="8.5" width="125" height="96" />
      <rect className="ink" x="114.5" y="8.5" width="125" height="16" />
      <text className="mono on-ink" x="122" y="20">lean 4</text>
      <text className="mono" x="122" y="44">
        <tspan className="green-text">def</tspan> ac7 :=
      </text>
      <text className="mono" x="134" y="60">n ≤ max</text>
      <rect className="green" x="174" y="84" width="58" height="14" />
      <text className="mono on-ink" x="181" y="94">checked</text>
    </svg>
  );
}

/** Enforce it: actions pass a gate; the one that breaks the rule stops at it. */
export function SchemaEnforce() {
  return (
    <svg className="sch" viewBox="0 0 240 112" aria-hidden="true">
      <line className="faint" x1="0" y1="56" x2="240" y2="56" />
      <rect className="ln" x="10.5" y="50.5" width="12" height="12" />
      <rect className="ln" x="34.5" y="50.5" width="12" height="12" />
      <rect className="ln" x="58.5" y="50.5" width="12" height="12" />
      <rect className="red" x="90" y="50" width="13" height="13" />
      <rect className="ink" x="112" y="18" width="10" height="76" />
      <text className="mono" x="117" y="12" textAnchor="middle">kernel</text>
      <rect className="ink" x="140" y="50" width="13" height="13" />
      <rect className="ink" x="164" y="50" width="13" height="13" />
      <rect className="ink" x="188" y="50" width="13" height="13" />
      <text className="mono red-text" x="104" y="84" textAnchor="end">blocked</text>
      <text className="mono" x="140" y="84">passed · signed</text>
    </svg>
  );
}

/**
 * The comparison table's first row, drawn: one action, run eight times. The
 * judge's answers vary; the kernel's don't. Labelled as an illustration, not
 * a measurement.
 */
const JUDGE_RUNS = [1, 0, 1, 1, 0, 1, 0, 1];

export function Consistency() {
  const deny = JUDGE_RUNS.filter(Boolean).length;
  return (
    <figure className="consist" aria-label="Illustration: the same action run eight times">
      <figcaption>same action · 8 runs · illustration</figcaption>
      <div className="consist-row">
        <span className="consist-label">llm judge</span>
        <span className="consist-runs">
          {JUDGE_RUNS.map((d, i) => (
            <i key={i} className={d ? "is-deny" : "is-allow"} />
          ))}
        </span>
        <span className="consist-count">
          {deny} deny · {JUDGE_RUNS.length - deny} allow
        </span>
      </div>
      <div className="consist-row">
        <span className="consist-label">biject gate</span>
        <span className="consist-runs">
          {JUDGE_RUNS.map((_, i) => (
            <i key={i} className="is-block" />
          ))}
        </span>
        <span className="consist-count">{JUDGE_RUNS.length} deny</span>
      </div>
    </figure>
  );
}

/** Draw a bitmap as a dot grid: lit cells large, the rest faint. */
function DotBitmap({ rows, className }: { rows: string[]; className: string }) {
  const step = 8;
  const w = rows[0].length * step;
  const h = rows.length * step;
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      {rows.flatMap((row, r) =>
        [...row].map((c, col) => (
          <circle
            key={`${r}-${col}`}
            className={c === "#" ? "dot-on" : "dot-off"}
            cx={col * step + step / 2}
            cy={r * step + step / 2}
            r={c === "#" ? 2.4 : 1}
          />
        )),
      )}
    </svg>
  );
}

/** The wordmark's maps-to arrow (|→), set in dots, for the About section. */
const MAPSTO = [
  "#................",
  "#............#...",
  "#.............#..",
  "#..............#.",
  "#################",
  "#..............#.",
  "#.............#..",
  "#............#...",
  "#................",
];

export function MapstoDots() {
  return <DotBitmap rows={MAPSTO} className="dots dots-mapsto" />;
}

/** The end-of-proof mark (∎), in dots, to close the page. */
const QED = ["######", "######", "######", "######", "######", "######", "######"];

export function QedDots() {
  return <DotBitmap rows={QED} className="dots dots-qed" />;
}
