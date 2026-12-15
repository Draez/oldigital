import Image from "next/image";

// TODO: replace placeholders with real URLs
const TV_URL = "#huomenta-suomi"; // Huomenta Suomi -klippi (MTV)
const PIA_URL = "#pia-kauma"; // Pia Kauma -kampanjasivusto
const SWOONY_URL = "https://swoony.io";
const EMAIL = "oskar.lehtonen@oldigital.fi";

export default function Home() {
  return (
    <>
      <div className="grain" aria-hidden="true" />

      <nav className="nav">
        <a href="#" className="brand">
          OL<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#work">Työt</a>
          <a href="#about">Minä</a>
          <a href={`mailto:${EMAIL}`} className="nav-cta">
            Aloita projekti
          </a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="dot" /> OL Digital — yhden hengen digitoimisto
          </p>
          <h1>
            Verkkosivut,
            <br />
            jotka tekevät
            <br />
            <em>tulosta.</em>
          </h1>
          <p className="lead">
            Suunnittelen ja koodaan verkkosivut, sovellukset ja kampanjasivut
            alusta loppuun. Ei välikäsiä, ei projektipäälliköitä — suora linja
            tekijään.
          </p>
          <div className="hero-actions">
            <a href={`mailto:${EMAIL}`} className="btn-primary">
              Aloita projekti →
            </a>
            <a href="#work" className="btn-ghost">
              Katso työt
            </a>
          </div>
        </div>
        <div className="hero-photo">
          <Image
            src="/oskar.jpg"
            alt="Oskar Lehtonen, OL Digital"
            width={1140}
            height={1000}
            priority
          />
        </div>
      </header>

      <a href={TV_URL} className="press" target="_blank" rel="noopener noreferrer">
        <span className="press-live">● TV</span>
        <span className="press-label">Nähty:</span>
        <span className="press-name">MTV3 Huomenta Suomi</span>
        <span className="press-desc">— Swoonysta suorassa lähetyksessä</span>
        <span className="press-play">▶ Katso klippi</span>
      </a>

      <section className="stats">
        <div className="stat">
          <span className="stat-num">10+</span>
          <span className="stat-label">vuotta web-kehitystä</span>
        </div>
        <div className="stat">
          <span className="stat-num">8 000+</span>
          <span className="stat-label">rekisteröitynyttä käyttäjää Swoonyssa</span>
        </div>
        <div className="stat">
          <span className="stat-num">1</span>
          <span className="stat-label">tekijä — sama ihminen ideasta julkaisuun</span>
        </div>
      </section>

      <section className="section" id="work">
        <div className="section-header">
          <span className="kicker">Valitut työt</span>
          <h2>Kaksi projektia. Mitattavat tulokset.</h2>
        </div>

        <article className="case">
          <div className="case-index">01</div>
          <div className="case-body">
            <div className="case-meta">
              <span>AI-sovellus</span>
              <span>Web + mobiili</span>
              <span>2024–2026</span>
            </div>
            <h3>
              <a href={SWOONY_URL} target="_blank" rel="noopener noreferrer">
                Swoony <span className="arrow">↗</span>
              </a>
            </h3>
            <p>
              Tekoälypohjainen matchmaking-palvelu, joka haastaa swipe-sovellukset.
              Rakensin tuotteen kokonaisuudessaan: mobiilisovellus, web-sovellus,
              AI-matchmaking-putki ja tilausmalli.
            </p>
            <div className="case-highlights">
              <div>
                <strong>8 000+</strong>
                <span>rekisteröitynyttä käyttäjää</span>
              </div>
              <div>
                <strong>AI</strong>
                <span>automaattinen matchmaking</span>
              </div>
              <div>
                <strong>TV</strong>
                <a href={TV_URL} target="_blank" rel="noopener noreferrer">
                  Huomenta Suomi ▶
                </a>
              </div>
            </div>
          </div>
        </article>

        <article className="case">
          <div className="case-index">02</div>
          <div className="case-body">
            <div className="case-meta">
              <span>Kampanjasivusto</span>
              <span>WordPress</span>
            </div>
            <h3>
              <a href={PIA_URL} target="_blank" rel="noopener noreferrer">
                Pia Kauma <span className="arrow">↗</span>
              </a>
            </h3>
            <p>
              Kampanjasivusto WordPressillä. Selkeä viesti, nopea latautuminen ja
              helppo ylläpito, jotta sisältöä on helppo päivittää kampanjan aikana.
            </p>
          </div>
        </article>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((i) => (
            <span key={i}>
              Verkkosivut ✦ Mobiilisovellukset ✦ WordPress ✦ Next.js ✦ AI-integraatiot ✦
              Kampanjasivut ✦{" "}
            </span>
          ))}
        </div>
      </div>

      <section className="section" id="services">
        <div className="section-header">
          <span className="kicker">Mitä teen</span>
          <h2>Kolme asiaa, hyvin.</h2>
        </div>
        <div className="services">
          <div className="service">
            <span className="num">01</span>
            <h3>Verkkosivut</h3>
            <p>Nopeat, tyylikkäät sivut WordPressillä tai Next.js:llä — sinun tarpeen mukaan, ei toisinpäin.</p>
          </div>
          <div className="service">
            <span className="num">02</span>
            <h3>Sovellukset</h3>
            <p>Web- ja mobiilisovellukset ideasta App Storeen. Swoony on todiste siitä, että se onnistuu.</p>
          </div>
          <div className="service">
            <span className="num">03</span>
            <h3>Kampanjat</h3>
            <p>Kampanja- ja laskeutumissivut, jotka julkaistaan ajallaan ja muuttavat kävijät toiminnaksi.</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-photo">
          <Image src="/oskar.jpg" alt="" width={1140} height={1000} />
        </div>
        <div className="about-copy">
          <span className="kicker">Kuka</span>
          <h2>Moi, olen Oskar.</h2>
          <p>
            Olen tehnyt verkkosivuja ja sovelluksia yli kymmenen vuotta. OL Digital on
            yhden hengen toimisto: kun otat yhteyttä, puhut suoraan sen ihmisen kanssa,
            joka suunnittelee ja koodaa projektisi.
          </p>
          <p>
            Rakensin Swoonyn nollasta yli 8 000 käyttäjän palveluksi — ja kävin
            kertomassa siitä Huomenta Suomessa. Samaa tekemistä tuon jokaiseen
            asiakasprojektiin.
          </p>
        </div>
      </section>

      <footer className="footer" id="contact">
        <span className="kicker">Valmis aloittamaan?</span>
        <h2>
          Kerro projektistasi.
          <br />
          <em>Tehdään se yhdessä.</em>
        </h2>
        <a href={`mailto:${EMAIL}`} className="footer-mail">
          {EMAIL} →
        </a>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} OL Digital</span>
          <span>Helsinki, Suomi</span>
        </div>
      </footer>
    </>
  );
}
