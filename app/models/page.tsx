import type { Metadata } from "next";
import { publicModels } from "./model-data";
import { ModelLibrary } from "./live-models";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const sources = ["MakerWorld", "Printables", "Thingiverse"] as const;

export const metadata: Metadata = {
  title: "CC0 Model Library — Makerix",
  description: "Explore a curated collection of public-domain 3D models from MakerWorld, Printables, and Thingiverse.",
};

export default function ModelsPage() {
  return (
    <main className="library-page">
      <nav className="library-nav shell" aria-label="Model library navigation">
        <a className="wordmark" href={`${basePath}/`}>Makerix<span>.</span></a>
        <a className="library-back" href={`${basePath}/`}>← Back home</a>
      </nav>

      <header className="library-hero shell">
        <p className="eyebrow"><span>●</span> Curated for open making</p>
        <h1>Public-domain<br /><em>model library.</em></h1>
        <div className="library-intro">
          <p>Explore a live collection of models whose source pages displayed a CC0 or Public Domain dedication when reviewed.</p>
          <p className="license-note">Licenses can change. We link directly to every original listing so you can confirm the current terms before ordering or reusing a file.</p>
        </div>
        <div className="library-jump" aria-label="Jump to a source">
          {sources.map((source) => <a key={source} href={`#${source.toLowerCase()}`}>{source}</a>)}
        </div>
      </header>

      <ModelLibrary fallback={publicModels} basePath={basePath} />

      <section className="library-cta">
        <div className="shell">
          <p className="eyebrow"><span>●</span> Found your next print?</p>
          <h2>Send us the link.<br /><em>We’ll make it real.</em></h2>
          <a className="button button-light" href="https://instagram.com/makerix_3d" target="_blank" rel="noreferrer">DM @makerix_3d ↗</a>
        </div>
      </section>
    </main>
  );
}
