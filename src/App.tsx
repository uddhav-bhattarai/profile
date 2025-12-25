import { useEffect, useState, useRef } from 'react'
import './App.css'
import { 
  SOVEREIGN_IDENTITY, 
  TECHNOLOGICAL_INFRASTRUCTURE, 
  ARCHITECTURAL_ARCHETYPES, 
  FORMAL_CREDENTIALS 
} from './SourceLinks'

// Scroll Reveal Component for liquid transitions
function Reveal({ children }: { children: React.ReactNode }) {
  const [isVisible, setIsVisible] = useState(false)
  const domRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting))
    }, { threshold: 0.1 })
    
    if (domRef.current) observer.observe(domRef.current)
    return () => {
      if (domRef.current) observer.unobserve(domRef.current)
    }
  }, [])

  return (
    <div
      className={`reveal-wrapper ${isVisible ? 'reveal-visible' : 'reveal-hidden'}`}
      ref={domRef}
    >
      {children}
    </div>
  )
}

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [showAllCerts, setShowAllCerts] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="sovereign-application">
      <header className={`sovereign-header glass-morphism ${scrolled ? 'atmospheric' : ''}`}>
        <div className="structural-container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          <a href="#" className="monogram">UB</a>
          <nav className="navigation-links">
            <a href="#projects" className="navigation-anchor">Projects</a>
            <a href="#infrastructure" className="navigation-anchor">Tech Stack</a>
            <a href="#credentials" className="navigation-anchor">Certificates</a>
            <a href="#contact" className="navigation-anchor">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="architectural-entrance">
          <div className="structural-container">
            <div className="hero-split-layout">
              <div className="hero-content-left">
                <Reveal>
                  <span className="section-label">{SOVEREIGN_IDENTITY.designation}</span>
                  <h1 className="entrance-monument">
                    Building <span className="gold-text">Modern</span> <br /> 
                    Full Stack Systems.
                  </h1>
                  <p className="hero-summary">
                    {(SOVEREIGN_IDENTITY as any).executiveSummary}
                  </p>
                  <div style={{ marginTop: '3rem' }}>
                    <a href="#projects" className="btn-master">Explore Projects</a>
                    <a href="#contact" className="btn-master outline" style={{ marginLeft: '1.5rem' }}>Get In Touch</a>
                  </div>
                </Reveal>
              </div>
              <div className="hero-visual-right">
                <Reveal>
                  <div className="hero-visual-wrapper">
                    <div className="hero-profile-container detailed-3d">
                      <img src={(SOVEREIGN_IDENTITY as any).profilePicture} alt={SOVEREIGN_IDENTITY.name} className="hero-profile-image" />
                      <div className="hero-3d-glow"></div>
                      <div className="hero-overlay-highlight"></div>
                    </div>
                    {/* DECORATIVE ELEMENTS */}
                    <div className="ambient-accent-one"></div>
                    <div className="ambient-accent-two"></div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* PERSPECTIVE */}
        <section className="structural-container">
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto' }}>
              <span className="section-label">Perspective</span>
              <h2 className="master-title">My Vision.</h2>
              <p style={{ fontSize: '1.2rem', lineHeight: '2', color: 'var(--platinum)', fontWeight: 300 }}>
                {SOVEREIGN_IDENTITY.narrative}
              </p>
            </div>
          </Reveal>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="structural-container section-projects">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <Reveal>
              <span className="section-label">Full Stack Engineering</span>
              <h2 className="master-title">Projects.</h2>
              <p style={{ color: 'var(--muted-text)', maxWidth: '800px', margin: '0 auto', fontSize: '1.15rem' }}>
                Production-grade systems architected for resilience and organic user experience.
              </p>
            </Reveal>
          </div>
          
          <div className="archetype-sequence">
            {ARCHITECTURAL_ARCHETYPES.map((unit) => (
              <Reveal key={unit.id}>
                <div className="archetype-unit glass-morphism">
                  <div className="archetype-visual">
                    <span className="mono" style={{ fontSize: '0.9rem', opacity: 0.3 }}>STACK_TRACE_{unit.id}</span>
                  </div>
                  <div className="archetype-signature">
                    <div className="project-stack">
                      {(unit as any).stack?.map((slug: string) => (
                        <img 
                          key={slug}
                          src={`https://skillicons.dev/icons?i=${slug}`}
                          alt={slug}
                          className="project-tech-icon"
                          title={slug.toUpperCase()}
                        />
                      ))}
                    </div>
                    <div className="resonance-badge">{unit.resonance}</div>
                    <h3 className="archetype-label">{unit.moniker}</h3>
                    <p style={{ color: 'var(--muted-text)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                      {unit.exposition}
                    </p>
                    <a href={unit.gateway} className="gold-text mono" style={{ fontSize: '0.8rem', letterSpacing: '0.1em', fontWeight: 600 }}>
                      SYSTEM_EXPLORER &rsaquo;
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* INFRASTRUCTURE */}
        <section id="infrastructure" className="structural-container">
          <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
            <Reveal>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span className="section-label">Proficiencies</span>
                <h2 className="master-title">Tech Stack.</h2>
                <p style={{ color: 'var(--muted-text)', maxWidth: '800px', margin: '0 auto', fontSize: '1.15rem' }}>
                  A comprehensive stack of modern technologies I use to build complete web applications, from interactive frontends to reliable backends.
                </p>
              </div>
            </Reveal>
          </div>
          
          <div className="infrastructure-matrix">
            {TECHNOLOGICAL_INFRASTRUCTURE.map((domain) => (
              <div key={domain.domain} className="domain-column">
                <Reveal>
                  <div className="domain-content-wrapper">
                    <span className="domain-label">{domain.domain}</span>
                    <div className="domain-components">
                      {domain.stack.map(token => {
                        const techName = token.split(' ')[0].toLowerCase().replace('.', '');
                        const iconSlug = {
                          'react': 'react',
                          'nextjs': 'nextjs',
                          'typescript': 'typescript',
                          'tailwind': 'tailwind',
                          'nodejs': 'nodejs',
                          'express': 'express',
                          'nestjs': 'nestjs',
                          'django': 'django',
                          'postgresql': 'postgres',
                          'redis': 'redis',
                          'mongodb': 'mongodb',
                          'elasticsearch': 'elasticsearch',
                          'aws': 'aws',
                          'kubernetes': 'kubernetes',
                          'docker': 'docker',
                          'ci/cd': 'githubactions'
                        }[techName] || techName;

                        return (
                          <span key={token} className="component-token">
                            <img 
                              src={`https://skillicons.dev/icons?i=${iconSlug}`} 
                              alt={techName} 
                              className="tech-logo"
                            />
                            {token}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </section>

        {/* CREDENTIALS */}
        <section id="credentials" className="structural-container">
          <div style={{ marginBottom: '6rem', textAlign: 'center' }}>
            <Reveal>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span className="section-label">Credentials</span>
                <h2 className="master-title">Certificates.</h2>
                <p style={{ color: 'var(--muted-text)', fontSize: '1.25rem', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto' }}>
                  Verified expertise across distributed cloud environments, high-availability backends, and full-stack architecture.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="expertise-grid">
            {FORMAL_CREDENTIALS.slice(0, showAllCerts ? FORMAL_CREDENTIALS.length : 4).map((cert, idx) => (
              <Reveal key={idx}>
                <div className="credential-artifact" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <h4 style={{ margin: '0 0 1rem 0', fontSize: '1.25rem' }}>{cert.title}</h4>
                  <p style={{ color: 'var(--muted-text)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{cert.authority}</p>
                  <a href={cert.verification} className="gold-text mono" style={{ fontSize: '0.75rem', display: 'inline-block' }}>
                    VERIFY_TOKEN &rsaquo;
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          {FORMAL_CREDENTIALS.length > 4 && (
            <div style={{ textAlign: 'center', marginTop: '4rem' }}>
              <button 
                onClick={() => setShowAllCerts(!showAllCerts)}
                className="btn-master"
                style={{ padding: '1rem 3rem', fontSize: '0.8rem' }}
              >
                {showAllCerts ? 'Show Less' : 'View More Artifacts'}
              </button>
            </div>
          )}
        </section>

        {/* CONTACT */}
        <section id="contact" className="resonance-chamber">
          <div className="structural-container">
            <Reveal>
              <span className="section-label">Contact</span>
              <h2 className="resonance-pulse">Initialize <br /> Connection.</h2>
              <a href={`mailto:${SOVEREIGN_IDENTITY.communication}`} className="communication-link">
                {SOVEREIGN_IDENTITY.communication}
              </a>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', marginTop: '6rem' }}>
                {Object.keys(SOVEREIGN_IDENTITY.networks).map(key => (
                  <a key={key} href={(SOVEREIGN_IDENTITY.networks as any)[key]} className="navigation-anchor">
                    {key.toUpperCase()}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer style={{ padding: '6rem 0', opacity: 0.4, borderTop: '1px solid var(--glass-border)' }}>
        <div className="structural-container" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
          <div>&copy; {new Date().getFullYear()} // PIERCE_SYSTEMS</div>
          <div className="gold-text">BEST_OF_THE_BEST</div>
        </div>
      </footer>
    </div>
  )
}

export default App
