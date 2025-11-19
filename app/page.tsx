export default function Home() {
  return (
    <>
      <div className="glow-blob"></div>

      <nav>
        <a href="#" className="brand">
          OL<span>.</span>
        </a>
        <a href="#contact" className="nav-cta">
          Aloita projekti
        </a>
      </nav>

      <header className="hero">
        <h1>
          MODERNIT <br />
          VERKKOSIVUT
        </h1>
        <p>
          10+ vuoden kokemus verkkosivustojen suunnittelusta ja kehityksestä.
        </p>
        <div>
          <a href="#work" className="btn-primary">
            Katso työmme
          </a>
        </div>
      </header>

      <div className="marquee-container">
        <div className="marquee-content">
          <span>UI suunnittelu</span>
          <span>Web kehitys</span>
          <span>Mobiilikehitys</span>
          <span>Strategia</span>
          <span>Verkkokaupat</span>
          <span>Brändi identiteetti</span>
          <span>Landing sivustot</span>
        </div>
      </div>


      <section className="section" id="services">
        <div className="section-header">
          <h2>Ryhdytäänkö hommiin?</h2>
        </div>
        <div className="grid">
          <div className="card">
            <span className="number">01</span>
            <h3>Minimalistinen suunnittelu</h3>
            <p>
              Suunnittelemme tyylikkäitä ja minimalistisia verkkosivustoja, joita on miellyttävä käyttää laitteesta riippumatta.
            </p>
          </div>
          <div className="card">
            <span className="number">02</span>
            <h3>Suorituskyky edellä</h3>
            <p>
              Vaikka sivusto olisi kuinka hieno, ei se auta, jos se ei lataudu nopeasti.
            </p>
          </div>
          <div className="card">
            <span className="number">03</span>
            <h3>Modernit teknologiat</h3>
            <p>
              Hyödynnän työssäni modernia teknologiaa, jotta sivustosi toimii nopeasti ja tehokkaasti.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="section-header">
          <h2>Valitut projektit</h2>
          <p style={{ color: "var(--text-muted)" }}>Muutamia projekteja</p>
        </div>
        <div className="work-grid">
          <a href="https://swoony.io" className="project-card" target="_blank" rel="noopener noreferrer">
            <div className="project-image-container">
              <img src="https://images.unsplash.com/photo-1542338332-76971ae8c292?q=80&w=2070&auto=format&fit=crop" alt="A love heart in hands" className="project-image" />
            </div>
            <div className="project-details">
              <div className="project-meta">
                <span>VERKKOSIVUT</span>
                <span>•</span>
                <span>2025</span>
              </div>
              <h3>Swoony <span className="project-arrow">↗</span></h3>
              <p style={{ color: "var(--text-muted)" }}>Moderni sivusto matchmaking -sovellukselle</p>
            </div>
          </a>
          <a href="https://leviltamokki.fi" className="project-card" target="_blank" rel="noopener noreferrer">
            <div className="project-image-container">
              <img src="https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?q=80&w=2070&auto=format&fit=crop" alt="Snowy mountain landscape" className="project-image" />
            </div>
            <div className="project-details">
              <div className="project-meta">
                <span>VERKKOSIVUT / AJANVARAUS</span>
                <span>•</span>
                <span>2024</span>
              </div>
              <h3>Leviltämökki.fi<span className="project-arrow">↗</span></h3>
              <p style={{ color: "var(--text-muted)" }}>Moderni verkkosivusto mökkivuokrasta tekevälle yritykselle</p>
            </div>
          </a>
        </div>
      </section>


      <footer id="contact">
        <div className="footer-left">
          <p style={{ color: "var(--text-muted)", marginBottom: "1rem" }}>
            Valmis aloittamaan?
          </p>
          <h2>
            Keskustellaan
            <br />
            Ota yhteyttä.
          </h2>
          <a href="mailto:oskar.lehtonen@oldigital.fi">oskar.lehtonen@oldigital.fi</a>
        </div>
        <div className="footer-right">
          <p>&copy; 2025 OL Digital. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}
