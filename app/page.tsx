import Link from "next/link";
import { PRIVACY_URL, abs, asset } from "../site.config";
import { BRAND, BRAND_DESCRIPTION, GAME_PATH } from "./content";

function StructuredData() {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND,
    url: abs("/"),
    logo: abs("/img/logo-512.png"),
    description: BRAND_DESCRIPTION,
    legalName: "JobRhino LLC",
  };
  const site = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND,
    url: abs("/"),
  };
  return (
    <>
      {[org, site].map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }} />
      ))}
    </>
  );
}

export default function Home() {
  return (
    <>
      <StructuredData />
      <div className="wrap">
        <header className="top">
          <Link href="/" className="brand"><img src={asset("/img/logo-192.png")} alt="" width={36} height={36} /><span>{BRAND}</span></Link>
          <nav aria-label="Sections"><a href="#games">Our games</a><a href="#promise">Our promise</a><a href="#story">Our story</a></nav>
        </header>

        <main>
          <div className="brandhero">
            <img className="mark" src={asset("/img/logo-192.png")} alt="" width={84} height={84} />
            <h1>Calm, kind games for little ones.</h1>
            <p className="lead" style={{ fontSize: "1.2rem", color: "var(--muted)" }}>
              We&apos;re a family making games for children about 3 to 6: gentle to play, honest to buy, and quietly teaching something real. Small games that help little minds grow.
            </p>
          </div>
        </main>
      </div>

      <section className="alt" id="games" aria-labelledby="games-h">
        <div className="wrap">
          <p className="kicker">Our games</p>
          <h2 id="games-h">Play with us</h2>
          <Link className="gamecard" href={GAME_PATH}>
            <img className="cover" src={asset("/img/01-find-the-baby.jpg")} alt="A baby lion hiding behind a bush on the savannah, with Leo the lion cub helping" width={1280} height={800} />
            <div className="body">
              <img className="appicon" src={asset("/img/icon.png")} alt="" width={72} height={72} />
              <h3>Hide &amp; Seek Sanctuary</h3>
              <p>Find the lost baby animals, bring them home to their families and build your own wildlife sanctuary. Three wild worlds, eighteen animal families and four mini games.</p>
              <p>$4.99, once. iPhone, iPad and Android.</p>
              <span className="more">See the game →</span>
            </div>
          </Link>
          <div className="gamecard soon">
            <div className="body">
              <h3>More games are growing</h3>
              <p>A fourth world for Hide &amp; Seek Sanctuary is on its way, with more games to follow.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="promise" aria-labelledby="promise-h">
        <div className="wrap">
          <p className="kicker">Our promise</p>
          <h2 id="promise-h">What every Tiny Acorn game is</h2>
          <div className="values">
            <div><b>No ads, ever</b><p>Nothing to skip, nothing to tap by accident.</p></div>
            <div><b>Pay once</b><p>No subscriptions, and no buttons asking your child for money.</p></div>
            <div><b>Collects no data</b><p>Progress stays on your device. Nothing is tracked or sent.</p></div>
            <div><b>Works offline</b><p>Good for car trips and flights. No internet needed.</p></div>
            <div><b>Calm by design</b><p>No timers, streaks or &quot;game over&quot;. Kind hints instead.</p></div>
            <div><b>Grows with your child</b><p>Gets harder only when they&apos;re ready, one skill at a time.</p></div>
          </div>
        </div>
      </section>

      <section className="alt" id="story" aria-labelledby="story-h">
        <div className="wrap story">
          <img src={asset("/img/leo.webp")} alt="Leo the lion cub" width={295} height={512} loading="lazy" />
          <div>
            <p className="kicker">Made by a family</p>
            <h2 id="story-h">We started with our daughter</h2>
            <p>We wanted a game for our little girl that was calm, kind and actually taught her something, without ads, timers or buttons asking for money. We couldn&apos;t find one, so we made it. Every acorn starts small. Now our games are for your family too.</p>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span>© 2026 {BRAND} · JobRhino LLC</span>
          <span><a href={PRIVACY_URL}>Privacy</a> · <a href={`${PRIVACY_URL}#contact`}>Contact</a></span>
        </div>
      </footer>
    </>
  );
}
