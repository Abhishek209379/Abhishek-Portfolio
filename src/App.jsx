import { useEffect, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react'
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
import ScrollProgress from './components/ScrollProgress'
import AmbientField from './components/AmbientField'
import TiltCard from './components/TiltCard'
import TechMarquee from './components/TechMarquee'
import profilePhoto from './assets/profile-photo.jpg'
import { fadeUp, staggerParent, viewportOnce } from './lib/motion'
import './App.css'

const navLinks = [
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#work', id: 'work', label: 'Experience' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#contact', id: 'contact', label: 'Contact' },
  { href: '#about', id: 'about', label: 'About' },
]

function App() {
  const reduced = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const nodes = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(visible.target.id)
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0.1, 0.25, 0.5] },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="page">
      <ScrollProgress />
      <AmbientField />

      <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
        <motion.a
          className="logo"
          href="#top"
          whileHover={reduced ? undefined : { scale: 1.06, rotate: -4 }}
          whileTap={{ scale: 0.96 }}
        >
          AG
        </motion.a>
        <button
          className={`menu-btn ${menuOpen ? 'menu-btn--open' : ''}`}
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <LayoutGroup>
          <nav className="nav-links nav-links--desktop">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={active === link.id ? 'is-active' : ''}
                onClick={closeMenu}
              >
                {active === link.id && (
                  <motion.span className="nav-pill" layoutId="nav-pill" />
                )}
                <span>{link.label}</span>
              </a>
            ))}
            <motion.a
              className="nav-cta"
              href={profile.resumeFile}
              download
              whileHover={reduced ? undefined : { y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Resume
            </motion.a>
          </nav>
        </LayoutGroup>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="nav-links nav-links--mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <a className="nav-cta" href={profile.resumeFile} download onClick={closeMenu}>
              Resume
            </a>
          </motion.nav>
        )}
      </AnimatePresence>

      <main id="top">
        <section className="hero">
          <motion.div
            className="hero-copy"
            variants={staggerParent}
            initial="hidden"
            animate="visible"
          >
            <motion.p className="eyebrow" variants={fadeUp}>
              <span className="live-dot" aria-hidden="true" />
              {profile.role} · {profile.location.split(',')[0]}
            </motion.p>
            <motion.h1 variants={fadeUp}>{profile.name}</motion.h1>
            <motion.div variants={fadeUp}>
              <ProtectedText className="hero-lead" data={profile.heroLeadEncoded} />
            </motion.div>
            <motion.div className="hero-meta" variants={fadeUp}>
              <span>{profile.experience} experience</span>
              <span>{profile.location}</span>
              <span>React · Node · GraphQL · MongoDB</span>
            </motion.div>
            <motion.div className="hero-actions" variants={fadeUp}>
              <motion.a
                className="btn btn--primary"
                href="#projects"
                whileHover={reduced ? undefined : { y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                View projects
              </motion.a>
              <motion.a
                className="btn btn--ghost"
                href={profile.emailHref}
                whileHover={reduced ? undefined : { y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Get in touch
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-portrait"
            initial={{ opacity: 0, scale: 0.9, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="hero-ring"
              aria-hidden="true"
              animate={reduced ? undefined : { rotate: 360 }}
              transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
            />
            <motion.div
              className="hero-portrait-glow"
              aria-hidden="true"
              animate={reduced ? undefined : { y: [0, -10, 0], scale: [1, 1.04, 1] }}
              transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity }}
            />
            <img src={profilePhoto} alt={profile.name} />
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              Open to full-stack roles
            </motion.div>
          </motion.div>
        </section>

        <TechMarquee />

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
          <motion.div
            className="skill-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {skillGroups.map((group) => (
              <TiltCard key={group.title} className="card" variants={fadeUp}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </TiltCard>
            ))}
          </motion.div>
        </section>

        <section id="work" className="section">
          <Reveal className="section-heading">
            <p className="eyebrow">Experience</p>
            <h2>Where the work happens</h2>
          </Reveal>
          <Reveal as="article" className="timeline-card">
            <div className="timeline-rail" aria-hidden="true">
              <span />
            </div>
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
              <Reveal
                as="div"
                key={project.name}
                delay={index * 70}
                className={project.current ? 'project-span' : undefined}
              >
                <TiltCard className={`project-card ${project.current ? 'project-card--featured' : ''}`}>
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
                </TiltCard>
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
          <Reveal className="contact-panel">
            <div className="section-heading">
              <p className="eyebrow">Contact</p>
              <h2>Let’s build something solid</h2>
            </div>
            <p className="prose">
              Open to full-stack roles and product engineering conversations.
              Reach out by email or phone.
            </p>
            <div className="contact-links">
              <motion.a
                href={profile.emailHref}
                whileHover={reduced ? undefined : { y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {profile.email}
              </motion.a>
              <motion.a
                href={profile.phoneHref}
                whileHover={reduced ? undefined : { y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {profile.phone}
              </motion.a>
              <motion.a
                href={profile.resumeFile}
                download
                whileHover={reduced ? undefined : { y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Download resume
              </motion.a>
            </div>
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
          Motion.
        </p>
      </footer>
    </div>
  )
}

export default App
