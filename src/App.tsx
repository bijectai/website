import { Suspense, lazy, useEffect } from "react";
import { Careers } from "./components/Careers";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { News } from "./components/News";
import { NewsPost } from "./components/NewsPost";
import { NotFound } from "./components/NotFound";
import { ProofField } from "./components/ProofField";
import { TopBar } from "./components/TopBar";
import { findPost } from "./news";
import { applySeo, routeKey } from "./seo";

// Its own chunk, so the copy of an unlisted page doesn't ship in the bundle
// every other page loads.
const Atlas = lazy(() =>
  import("./components/Atlas").then((m) => ({ default: m.Atlas })),
);

export default function App() {
  // Arriving at e.g. /#research from another page is a full navigation: the
  // browser's native anchor jump fires before React has rendered the target
  // section, so it finds nothing and never scrolls. Scroll there ourselves
  // once mounted — and again after web fonts load, since they shift layout
  // enough to throw the landing position off. No-op when there's no hash.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const jump = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    jump();
    document.fonts?.ready.then(jump);
  }, []);

  // Title, description, canonical and social tags for the current route.
  // Each route is already served static HTML carrying these (see the `seo`
  // plugin in vite.config.ts); this keeps them right for crawlers that run
  // JavaScript, and is the only source for the 404 route.
  useEffect(() => {
    applySeo(window.location.pathname);
  }, []);

  // No router: switch on the pathname. The root renders the site, /about the
  // About page, /news the news list and /news/<slug> a post; anything else
  // falls back to the default 404 page.
  const path = window.location.pathname;
  const key = routeKey(path);
  if (key === "/news") {
    return <News />;
  }
  if (key.startsWith("/news/")) {
    const post = findPost(key.slice("/news/".length));
    return post ? <NewsPost item={post} /> : <NotFound />;
  }
  // About lives on the home page now; old links land on its section.
  if (path === "/about" || path === "/about/") {
    window.history.replaceState(null, "", "/#about");
  }
  if (path === "/careers" || path === "/careers/") {
    return <Careers />;
  }
  // Unlisted: no page on the site links here (see Atlas.tsx).
  if (key === "/atlas") {
    return (
      <Suspense fallback={null}>
        <Atlas />
      </Suspense>
    );
  }
  if (path !== "/" && routeKey(path) !== "/about") {
    return <NotFound />;
  }

  return (
    <>
      {/* Back to front: background type, then the page. The nav sits at the
          top like every other page; the hero shows the product, not an orb. */}
      <ProofField hero />
      <div className="topbar-gap" aria-hidden="true" />
      <TopBar />
      <Hero />
      <Footer />
    </>
  );
}
