import { useEffect, useState } from 'react'
import {
  education,
  experience,
  extras,
  impactStats,
  profile,
  projects,
  skillGroups,
} from './data/content'
import ProtectedText from './components/ProtectedText'
import Reveal from './components/Reveal'
import CountUp from './components/CountUp'
import profilePhoto from './assets/profile-photo.jpg'
import './App.css'

const navLinks = [
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
  { href: '#about', label: 'About' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="page">
      <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
        <a className="logo" href="#top">
          AG
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'nav-links nav-links--open' : 'nav-links'}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a className="nav-cta" href={profile.resumeFile} download onClick={closeMenu}>
            Resume
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy hero-copy--in">
            <p className="eyebrow hero-in-1">Software engineer · Vadodara</p>
            <h1 className="hero-in-2">{profile.name}</h1>
            <div className="hero-in-3">
              <ProtectedText className="hero-lead" data={profile.heroLeadEncoded} />
            </div>
            <div className="hero-meta hero-in-4">
              <span>{profile.experience} experience</span>
              <span>{profile.location}</span>
              <span>React · Node · GraphQL · MongoDB</span>
            </div>
            <div className="hero-actions hero-in-5">
              <a className="btn btn--primary" href="#projects">
                View projects
              </a>
              <a className="btn btn--ghost" href={profile.emailHref}>
                Get in touch
              </a>
            </div>
          </div>
          <div className="hero-portrait hero-portrait--in">
            <div className="hero-portrait-glow" aria-hidden="true" />
            <img src={profilePhoto} alt={profile.name} />
          </div>
        </section>

        <section className="stats">
          {impactStats.map((stat, index) => (
            <Reveal as="div" key={stat.label} delay={index * 80} className="stat-card">
              <p className="stat-value">
                <CountUp value={stat.value} />
              </p>
              <p className="stat-label">{stat.label}</p>
            </Reveal>
          ))}
        </section>

        <section id="skills" className="section">
          <Reveal className="section-heading">
            <p className="eyebrow">Skills</p>
            <h2>The stack I work with every day</h2>
          </Reveal>
          <div className="skill-grid">
            {skillGroups.map((group, index) => (
              <Reveal as="article" key={group.title} delay={index * 90} className="card">
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="work" className="section">
          <Reveal className="section-heading">
            <p className="eyebrow">Experience</p>
            <h2>Where the work happens</h2>
          </Reveal>
          <Reveal as="article" className="timeline-card">
            <div className="timeline-meta">
              <h3>
                {experience.role}
                <span> · {experience.company}</span>
              </h3>
              <p>{experience.period}</p>
            </div>
            <ul className="bullets">
              {experience.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="projects" className="section">
          <Reveal className="section-heading">
            <p className="eyebrow">Projects</p>
            <h2>Product work across gifting, property, trading, and more</h2>
          </Reveal>
          <div className="project-grid">
            {projects.map((project, index) => (
              <Reveal as="article" key={project.name} delay={index * 90} className="project-card">
                <div className="project-top">
                  <h3>
                    {project.name}
                    {project.current && <span className="current-badge">Current</span>}
                  </h3>
                  <span>{project.duration}</span>
                </div>
                <p className="project-desc">{project.description}</p>
                <ul className="tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="education" className="section section--split">
          <Reveal>
            <div className="section-heading">
              <p className="eyebrow">Education</p>
              <h2>{education.degree}</h2>
            </div>
            <p className="prose">
              {education.school} · {education.year} · Grade {education.grade}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="section-heading">
              <p className="eyebrow">Beyond delivery</p>
              <h2>Mentoring and measurable impact</h2>
            </div>
            <ul className="extras">
              {extras.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="contact" className="section contact">
          <Reveal className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2>Let’s build something solid</h2>
          </Reveal>
          <Reveal as="p" delay={80} className="prose">
            Open to full-stack roles and product engineering conversations.
            Reach out by email or phone.
          </Reveal>
          <Reveal delay={160} className="contact-links">
            <a href={profile.emailHref}>{profile.email}</a>
            <a href={profile.phoneHref}>{profile.phone}</a>
            <a href={profile.resumeFile} download>
              Download resume
            </a>
          </Reveal>
        </section>

        <section id="about" className="section">
          <Reveal className="section-heading">
            <p className="eyebrow">About</p>
            <h2>Building products that hold up under real use</h2>
          </Reveal>
          <Reveal as="p" delay={80} className="prose">
            {profile.summary}
          </Reveal>
          <Reveal delay={160} as="ul" className="chips">
            {profile.languages.map((item) => (
              <li key={item}>{item}</li>
            ))}
            {profile.hobbies.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React and
          Yarn.
        </p>
      </footer>
    </div>
  )
}

export default App
