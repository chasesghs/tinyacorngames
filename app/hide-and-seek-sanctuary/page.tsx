import type { Metadata } from "next";
import Link from "next/link";
import { APP_STORE_URL, GOOGLE_PLAY_URL, PRIVACY_URL, abs, asset } from "../../site.config";
import { BRAND, DESCRIPTION, FAQ, GAME_PATH, NAME, PRICE, TITLE, VIDEOS, VIDEO_DATE } from "../content";

const OG_IMAGE = {
  url: abs("/img/01-find-the-baby.jpg"),
  width: 1280,
  height: 800,
  alt: "A baby lion hiding behind a bush on the savannah, with Leo the lion cub helping",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: abs(GAME_PATH) },
  openGraph: { type: "website", url: abs(GAME_PATH), siteName: BRAND, title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

const appleIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1zM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z" /></svg>
);
const playIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 1.8c-.3.3-.4.7-.4 1.2v18c0 .5.1.9.4 1.2L13.7 12 3.6 1.8zm11.2 11.3 2.6 2.6-11.7 6.7 9.1-9.3zm0-2.2L5.7 1.6l11.7 6.7-2.6 2.6zm3.9-1.8 3 1.7c.9.5.9 1.9 0 2.4l-3 1.7-2.9-2.9 2.9-2.9z" /></svg>
);

function StoreButton({ url, icon, store, live, soon }: { url: string | null; icon: React.ReactNode; store: string; live: string; soon: string }) {
  const label = (
    <>
      {icon}
      <span><small>{url ? live : soon}</small>{store}</span>
    </>
  );
  return url ? (
    <a className="store" href={url} rel="noopener">{label}</a>
  ) : (
    <span className="store" title="Coming soon">{label}</span>
  );
}

function Video({ id, alt }: { id: keyof typeof VIDEOS; alt: string }) {
  return (
    <div className="media">
      <video
        src={asset(`/video/${id}.mp4`)}
        poster={asset(`/video/${id}.jpg`)}
        autoPlay muted loop playsInline preload="metadata"
        aria-label={alt}
        width={1280} height={800}
      />
      <span className="tag">Real gameplay</span>
    </div>
  );
}

function StructuredData() {
  const app = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: NAME,
    url: abs(GAME_PATH),
    description: DESCRIPTION,
    image: abs("/img/01-find-the-baby.jpg"),
    screenshot: ["01-find-the-baby", "03-three-worlds", "05-sanctuary", "08-journal"].map((f) => abs(`/img/${f}.jpg`)),
    applicationCategory: "GameApplication",
    applicationSubCategory: "Educational game",
    operatingSystem: "iOS, iPadOS, Android",
    inLanguage: "en",
    isFamilyFriendly: true,
    audience: { "@type": "PeopleAudience", suggestedMinAge: 3, suggestedMaxAge: 6 },
    offers: { "@type": "Offer", price: PRICE, priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: BRAND, url: abs("/") },
    ...(APP_STORE_URL || GOOGLE_PLAY_URL ? { sameAs: [APP_STORE_URL, GOOGLE_PLAY_URL].filter(Boolean) } : {}),
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const videos = (Object.keys(VIDEOS) as (keyof typeof VIDEOS)[]).map((k) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${NAME}: ${VIDEOS[k].name}`,
    description: VIDEOS[k].description,
    thumbnailUrl: abs(`/video/${k}.jpg`),
    contentUrl: abs(`/video/${k}.mp4`),
    uploadDate: VIDEO_DATE,
    duration: VIDEOS[k].duration,
  }));
  return (
    <>
      {[app, faq, ...videos].map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }} />
      ))}
    </>
  );
}

export default function HideAndSeekSanctuary() {
  return (
    <>
      <StructuredData />
      <div className="wrap">
        <header className="top">
          <Link href="/" className="brand"><img src={asset("/img/logo-192.png")} alt="" width={36} height={36} /><span>Tiny Acorn Games</span></Link>
          <nav aria-label="Sections">
            <a href="#explore">Explore</a><a href="#sanctuary">Sanctuary</a><a href="#grows">Grows with your child</a><a href="#faq">Questions</a>
          </nav>
        </header>

        <main>
          <div className="hero">
            <div>
              <p className="crumbs"><Link href="/">Tiny Acorn Games</Link> › Hide &amp; Seek Sanctuary</p>
              <img className="appicon" src={asset("/img/icon.png")} alt="Hide & Seek Sanctuary app icon" width={72} height={72} />
              <p className="kicker">For children about 3 to 6</p>
              <h1>Find the lost baby animals and bring them home.</h1>
              <p className="lead">A calm, storybook animal game. Children search three wild worlds for hiding babies, reunite each one with its real family, and build their very own wildlife sanctuary. Leo the lion cub talks them through it all, so even children who can&apos;t read yet can play on their own.</p>
              <ul className="promises">
                <li>No ads, ever</li><li>Pay once</li><li>No pop-ups asking for money</li><li>Works offline</li><li>Collects no data</li>
              </ul>
              <div className="stores">
                <StoreButton url={APP_STORE_URL} icon={appleIcon} store="App Store" live="Download on the" soon="Coming soon to the" />
                <StoreButton url={GOOGLE_PLAY_URL} icon={playIcon} store="Google Play" live="Get it on" soon="Coming soon to" />
                <span className="price">$4.99, once. iPhone, iPad and Android.</span>
              </div>
            </div>
            <div className="shot">
              <img src={asset("/img/01-find-the-baby.jpg")} alt="A baby lion hiding behind a bush on the savannah, with Leo the lion cub helping" width={1280} height={800} fetchPriority="high" />
            </div>
          </div>
        </main>
      </div>

      <section className="alt" id="explore" aria-labelledby="explore-h">
        <div className="wrap feature">
          <Video id="explore" alt="Gameplay: searching the savannah, rainforest and polar lands for hidden baby animals" />
          <div>
            <p className="kicker">Explore your own world</p>
            <h2 id="explore-h">Three wild worlds, eighteen families</h2>
            <p>Tap the bushes, rocks and trees to find who&apos;s hiding. Then help the baby find its real family.</p>
            <ul>
              <li><b>The savannah:</b> lion, elephant, giraffe, zebra, hippo and meerkat.</li>
              <li><b>The rainforest:</b> toucan, macaw, sloth, capuchin monkey, tree frog and jaguar.</li>
              <li><b>The polar lands:</b> polar bear, emperor penguin, harp seal, arctic fox, snowy owl and reindeer.</li>
            </ul>
            <p style={{ marginTop: 12 }}>Each new world opens as your child rescues animals in the last one, so there is always somewhere new to go.</p>
          </div>
        </div>
      </section>

      <section id="sanctuary" aria-labelledby="sanctuary-h">
        <div className="wrap feature flip">
          <Video id="sanctuary" alt="Gameplay: feeding, playing with and brushing the animals in the sanctuary, then decorating the keeper's hut" />
          <div>
            <p className="kicker">Create your sanctuary</p>
            <h2 id="sanctuary-h">Every family you rescue moves in</h2>
            <p>Your child&apos;s wildlife park fills up, one enclosure at a time.</p>
            <ul>
              <li><b>Families grow:</b> find a family again and a new baby joins its home.</li>
              <li><b>Care for them:</b> feed each animal the food it really eats, play ball and brush them.</li>
              <li><b>Learn as you go:</b> how each animal plays and keeps itself clean.</li>
              <li><b>Make it yours:</b> dress up your own keeper, give Leo a hat and decorate the keeper&apos;s hut with things you unlock.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="alt" id="grows" aria-labelledby="grows-h">
        <div className="wrap feature">
          <Video id="adaptive" alt="Gameplay: counting at an easy level, the grown-ups area showing each skill's level, then a harder round" />
          <div>
            <p className="kicker">Grows with your child</p>
            <h2 id="grows-h">It gets harder only when they&apos;re ready</h2>
            <p>The game quietly follows each child, one skill at a time: animal families, listening, counting, what animals eat and where they live. When a skill is easy for them, it gently steps up. When it&apos;s hard, it eases off.</p>
            <div className="levels">
              <div><b>Level 1</b>Pick the baby&apos;s family from two.</div>
              <div><b>Level 2</b>More families to choose from.</div>
              <div><b>Level 3</b>Mom and dad hide too.</div>
              <div><b>Level 4</b>The whole family hides across two places.</div>
            </div>
            <p style={{ marginTop: 14 }}>No scores, no timers, no &quot;game over&quot;. A wrong answer just gets a kind hint from Leo. Grown-ups can see every level, and move any of them, behind a parent question.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="more-h">
        <div className="wrap">
          <p className="kicker">More to play</p>
          <h2 id="more-h">Four mini games and a nature journal</h2>
          <div className="grid">
            {[
              ["game-sound", "Who says this?", "Listen to a real animal sound and find who made it.", "The Who says this? mini game: pick the animal that made the sound"],
              ["game-count", "Count", "Tap the animals one by one, then pick the number.", "The Count mini game: counting animals and picking the number"],
              ["game-feed", "Feed me", "Who eats meat, grass, fruit, leaves, fish or bugs?", "The Feed me mini game: matching animals to the food they eat"],
              ["game-where", "Where do I live?", "Find each animal's home on the world map.", "The Where do I live? mini game: placing animals on a world map"],
              ["08-journal", "The journal", "A nature book of every animal met, with real photos, footprints and true facts read aloud.", "The nature journal with a real animal photo, footprints and facts"],
              ["06-hut", "The keeper's hut", "Decorate it with posters, statues and walls from every world.", "The keeper's hut decorated with posters and statues"],
            ].map(([img, h, p, alt]) => (
              <div className="card" key={img}>
                <img src={asset(`/img/${img}.jpg`)} alt={alt} width={1280} height={800} loading="lazy" decoding="async" />
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt" aria-labelledby="story-h">
        <div className="wrap story">
          <img src={asset("/img/leo.webp")} alt="Leo the lion cub" width={295} height={512} loading="lazy" />
          <div>
            <p className="kicker">Made by a family</p>
            <h2 id="story-h">We made it for our daughter</h2>
            <p>We wanted a game for our little girl that was calm, kind and actually taught her something, without ads, timers or buttons asking for money. We couldn&apos;t find one, so we made it. Now it&apos;s for your family too.</p>
          </div>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-h">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <h2 id="faq-h">Questions parents ask</h2>
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>
                {f.a}
                {f.link && <> <a href={PRIVACY_URL}>{f.link.text}</a>.</>}
              </p>
            </details>
          ))}
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span>© 2026 Tiny Acorn Games · JobRhino LLC</span>
          <span><a href={PRIVACY_URL}>Privacy</a> · <a href={`${PRIVACY_URL}#contact`}>Contact</a></span>
        </div>
      </footer>
    </>
  );
}
