import { useEffect, useState } from "react";

// A column of squares pinned to the right edge of a long page: one per
// section, the current one drawn as a short filled rule. Hovering a square
// shows the section's name; clicking jumps to it. Wide screens only (CSS).
//
// It reads the page rather than taking a list, so a section added to the page
// shows up here without a second edit: every `main .as-section` whose heading
// has an id becomes an entry, labelled by its kicker (or the heading).

type Entry = { id: string; label: string };

export function SectionRail() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main .as-section"),
    );
    const found: { entry: Entry; el: HTMLElement }[] = [];
    for (const el of sections) {
      const heading = el.querySelector<HTMLElement>("h2[id]");
      const id = el.id || heading?.id;
      if (!id) continue;
      const kicker = el.querySelector<HTMLElement>(".as-kicker");
      const label = (kicker?.textContent || heading?.textContent || id).trim();
      found.push({ entry: { id, label }, el });
    }
    setEntries(found.map((f) => f.entry));

    // A section is current while it crosses the middle band of the screen.
    const observer = new IntersectionObserver(
      (records) => {
        for (const r of records) {
          if (r.isIntersecting) {
            setActive(found.findIndex((f) => f.el === r.target));
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    found.forEach((f) => observer.observe(f.el));
    return () => observer.disconnect();
  }, []);

  if (entries.length === 0) return null;

  return (
    <nav className="as-rail" aria-label="Sections on this page">
      <ol>
        {entries.map((e, i) => (
          <li key={e.id}>
            <a
              href={`#${e.id}`}
              className={i === active ? "is-active" : undefined}
              aria-current={i === active ? "location" : undefined}
            >
              <span className="as-rail-label">{e.label}</span>
              <span className="as-rail-mark" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
