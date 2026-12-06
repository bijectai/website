import type { CSSProperties } from "react";

import { KIND_LABEL, formatNewsDate, sortedNews } from "../news";
import { Origins } from "./Origins";
import { MapstoDots, QedDots, SchemaEnforce, SchemaFormalize, SchemaWrite } from "./Schematics";
import { WhyNotJudge } from "./WhyNotJudge";

// The landing page's first screen. Left: a filled label and the headline.
// Right: one quiet sentence. Under both, full width: one real rule becoming
// a proof (RuleToProof), which plays once on load. Behind everything, the
// ProofField; nothing else moves.
//
// Then one scroll, each section in a different form so it reads as edited,
// not templated: numbered steps, a comparison table, a paragraph over a row
// of marks, dated rows, a closing line. About and the latest news live here;
// /about jumps to #about, and /news stays as the full archive.

const PAPER_URL = "https://arxiv.org/abs/2604.01483";
const CONTACT = "dev@bijectai.com";

const STEPS = [
  {
    name: "Write it",
    text: "Policy, regulation, statute. Plain English, as it was written.",
    Figure: SchemaWrite,
  },
  {
    name: "Formalize it",
    text: "We translate it to Lean 4 and check the translation, not just the output.",
    Figure: SchemaFormalize,
  },
  {
    name: "Enforce it",
    text: "A proof kernel checks the work against the spec. Every verdict is signed.",
    Figure: SchemaEnforce,
  },
];

export function Hero() {
  return (
    <main className="landing">
      <section className="landing-hero wrap">
        <div className="landing-head">
          <div className="landing-head-main">
            <p className="tag">Regulation → Lean 4</p>
            <h1 className="landing-title">Regulation, compiled to proofs.</h1>
          </div>
          <p className="landing-sub">
            We translate written rules into Lean 4, check the translation,
            then check the work against it.
          </p>
        </div>
        <RuleToProof />
      </section>

      <section className="landing-more wrap" id="how" aria-label="How it works">
        <ol className="dot-steps">
          {STEPS.map((s) => (
            <li key={s.name}>
              <s.Figure />
              <h2>{s.name}</h2>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <WhyNotJudge />

      <section className="landing-about wrap" id="about" aria-labelledby="about-title">
        <div className="landing-split">
          <p className="tag" id="about-title">About</p>
          <p className="landing-about-text">
            Biject is founded on a simple primitive: if you can't prove it, you
            can't trust it. We build the tools that turn rules people wrote
            into specs a machine can check, starting with the{" "}
            <a href={PAPER_URL}>research</a> behind them.
          </p>
          <MapstoDots />
        </div>
        <Origins />
      </section>

      <section className="landing-news wrap" id="news" aria-labelledby="news-title">
        <div className="landing-split">
          <p className="tag" id="news-title">Latest</p>
          <ol className="landing-news-list">
            {sortedNews()
              .slice(0, 3)
              .map((item) => {
                const external = Boolean(item.href);
                return (
                  <li key={item.slug}>
                    <span className="landing-news-date">{formatNewsDate(item.date)}</span>
                    <span className="landing-news-kind">{KIND_LABEL[item.kind]}</span>
                    <a
                      href={item.href ?? `/news/${item.slug}`}
                      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    >
                      {item.title}
                      {external && <span aria-hidden="true"> ↗</span>}
                    </a>
                  </li>
                );
              })}
          </ol>
        </div>
      </section>

      <section className="landing-close wrap" aria-label="Contact">
        <div className="landing-close-row">
          <p className="landing-close-text">Ambiguity ends here.</p>
          <QedDots />
        </div>
        <p className="path-links">
          <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
          <a href={PAPER_URL}>read the paper</a>
          <a href="/news">all news</a>
          <a href="/careers">careers</a>
        </p>
      </section>
    </main>
  );
}

// One control, three rows: the rule as NIST wrote it (with the
// organization-defined values filled in), the Lean that states it, and a
// verdict against a real-looking record. Each row types itself in once, in
// order; reduced motion shows it all at rest. Pure CSS: the rows are clipped
// from the right and unclipped in steps.
function RuleToProof() {
  return (
    <figure className="r2p" aria-label="A NIST control, its Lean 4 statement, and a verdict">
      <div className="r2p-bar">
        <span className="r2p-chip">nist sp 800-53</span>
        <span className="r2p-bar-text">ac-7 · unsuccessful logon attempts</span>
      </div>

      <div className="r2p-row">
        <span className="r2p-label">rule</span>
        <p className="r2p-body r2p-rule" style={{ "--d": "0.2s", "--n": 92 } as CSSProperties}>
          Enforce a limit of 3 consecutive invalid logon attempts by a user
          during a 15-minute period.
        </p>
      </div>

      <div className="r2p-row">
        <span className="r2p-label">lean 4</span>
        <pre className="r2p-body r2p-lean" style={{ "--d": "1.9s", "--n": 52 } as CSSProperties}>
          <span className="k">def</span> ac7 (p : Policy) (u : User) : <span className="k">Prop</span> :={"\n"}
          {"  "}invalidLogons u p.window ≤ p.maxAttempts
        </pre>
      </div>

      <div className="r2p-row">
        <span className="r2p-label">verdict</span>
        <p className="r2p-body r2p-verdict" style={{ "--d": "3.1s", "--n": 40 } as CSSProperties}>
          <span>user jdoe · 5 invalid logons in 15 min</span>
          <span className="r2p-fail">violated</span>
          <span className="r2p-sig">signed · ed25519</span>
        </p>
      </div>
    </figure>
  );
}
