import { featuredModels } from "./models/model-data";
import { FeaturedModelGrid } from "./models/live-models";

const InstagramIcon = () => (
  <span className="instagram-icon" aria-hidden="true">
    <span />
  </span>
);

const Arrow = () => <span aria-hidden="true">↗</span>;

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="Makerix home">
          Makerix<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#process">Process</a>
          <a href="#models">Models</a>
        </div>
        <a className="nav-cta" href="https://instagram.com/makerix_3d" target="_blank" rel="noreferrer">
          Start a print <Arrow />
        </a>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span>●</span> Custom 3D printing studio</p>
          <h1>Make anything<br />you can <em>imagine.</em></h1>
          <p className="hero-lede">
            From a model you found online to a one-of-one idea, we turn digital designs into real objects — layer by layer.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://instagram.com/makerix_3d" target="_blank" rel="noreferrer">
              <InstagramIcon /> DM your idea <Arrow />
            </a>
            <a className="button button-ghost" href="#process">See how it works</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="blue-glow" />
          <div className="hero-video">
            <video autoPlay muted loop playsInline preload="metadata">
              <source src={`${basePath}/printer-hero.m4v`} type="video/mp4" />
            </video>
          </div>
          <p className="art-note">Your idea,<br /><strong>made real.</strong></p>
        </div>
        <div className="scroll-cue" aria-hidden="true"><span>Scroll to explore</span><i /></div>
      </section>

      <section className="ticker" aria-label="Makerix services">
        <div>
          <span>3D PRINTING</span><i>✦</i><span>CUSTOM MODELS</span><i>✦</i><span>FAST PROTOTYPES</span><i>✦</i><span>ANYTHING IMAGINABLE</span><i>✦</i>
        </div>
      </section>

      <section className="about shell section" id="about">
        <div className="section-kicker"><span>01</span> / ABOUT MAKERIX</div>
        <div className="about-grid">
          <h2>Small team.<br /><span>Big ideas.</span></h2>
          <div className="about-copy">
            <p>We’re a three-person team passionate about one simple fact: with 3D printing, you can build practically anything you can imagine.</p>
            <p>3D printing creates an object by building it in thin layers of melted plastic. Think of it like a pen that can draw in three dimensions — except the result is something you can hold.</p>
          </div>
          <div className="stat-card">
            <strong>∞</strong>
            <span>Ideas possible</span>
          </div>
        </div>
      </section>

      <section className="process section" id="process">
        <div className="shell">
          <div className="section-kicker"><span>02</span> / OUR PROCESS</div>
          <div className="section-heading">
            <h2>From a DM to<br /><span>your desktop.</span></h2>
            <p>Getting something printed should feel simple. We handle the technical side — you bring the idea.</p>
          </div>
          <div className="steps">
            <article>
              <span className="step-no">01</span>
              <div className="step-icon">⌁</div>
              <h3>Find or imagine it</h3>
              <p>Send us a model from MakerWorld, Printables, or Thingiverse — or describe something completely original.</p>
            </article>
            <article>
              <span className="step-no">02</span>
              <div className="step-icon">◎</div>
              <h3>DM the details</h3>
              <p>Message <a href="https://instagram.com/makerix_3d" target="_blank" rel="noreferrer">@makerix_3d</a> with a screenshot, shape, dimensions, or reference. We’ll talk it through.</p>
            </article>
            <article>
              <span className="step-no">03</span>
              <div className="step-icon">◇</div>
              <h3>We make it real</h3>
              <p>We prepare the model, print your piece, and refine it through prototypes when your design calls for it.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="models shell section" id="models">
        <div className="section-kicker"><span>03</span> / WHAT WE PRINT</div>
        <div className="model-grid">
          <article className="model-card ready">
            <div className="card-top"><span>READY-MADE</span><b>01</b></div>
            <div className="card-visual model-shape-one" aria-hidden="true"><i /><i /><i /></div>
            <h3>Found a model<br />you love?</h3>
            <p>Send us the link or a screenshot. We’ll print any 3D model you provide.</p>
            <div className="source-links">
              <a href="https://makerworld.com" target="_blank" rel="noreferrer">MakerWorld <Arrow /></a>
              <a href="https://printables.com" target="_blank" rel="noreferrer">Printables <Arrow /></a>
              <a href="https://thingiverse.com" target="_blank" rel="noreferrer">Thingiverse <Arrow /></a>
            </div>
          </article>
          <article className="model-card custom">
            <div className="card-top"><span>ONE-OF-ONE</span><b>02</b></div>
            <div className="card-visual model-shape-two" aria-hidden="true"><i /></div>
            <h3>Need something<br />totally unique?</h3>
            <p>We can model your idea from scratch, working together on shape, dimensions, and prototypes.</p>
            <a className="text-link" href="https://instagram.com/makerix_3d" target="_blank" rel="noreferrer">Start a custom project <Arrow /></a>
          </article>
        </div>
      </section>

      <section className="ideas section shell">
        <p className="section-kicker"><span>04</span> / MAKE IT YOURS</p>
        <div className="ideas-heading">
          <h2>Useful. Personal.<br /><span>Unexpected.</span></h2>
          <p>These designs are published under a CC0 or Public Domain dedication. Pick one, send us the link, and make it yours.</p>
        </div>
        <FeaturedModelGrid fallback={featuredModels} basePath={basePath} />
        <div className="ideas-action">
          <a className="button button-primary" href={`${basePath}/models/`}>Browse all public-domain models <Arrow /></a>
          <p>Live catalog · Published from Firestore</p>
        </div>
      </section>

      <section className="final-cta">
        <img src={`${basePath}/chrome-loop.png`} alt="" aria-hidden="true" />
        <div className="final-content shell">
          <p className="eyebrow"><span>●</span> Now taking new ideas</p>
          <h2>Ready to bring<br />your idea to <em>life?</em></h2>
          <a className="button button-light" href="https://instagram.com/makerix_3d" target="_blank" rel="noreferrer">
            <InstagramIcon /> Order on Instagram <Arrow />
          </a>
        </div>
      </section>

      <footer className="footer shell">
        <a className="wordmark" href="#top">Makerix<span>.</span></a>
        <p>Custom 3D printing<br />Anything imaginable.</p>
        <a href="https://instagram.com/makerix_3d" target="_blank" rel="noreferrer">Instagram ↗</a>
        <span>© 2026 Makerix</span>
      </footer>
    </main>
  );
}
