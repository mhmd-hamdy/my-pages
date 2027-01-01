import portrait from './assets/portrait.jpg'
import { contactEmail, links, projects, tools } from './data/projects'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="header__mark" href="#top" aria-label="Back to top">
          MH
        </a>
        <nav className="header__nav" aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero__text">
        <p className="eyebrow">Front-end developer</p>
        <h1>Mhmd Hamdy</h1>
        <p className="hero__lead">
          I build web interfaces with React, and I care about the details that decide whether an
          app feels finished: the routing that does not 404, the totals that add up, the empty
          state that explains itself.
        </p>
        <p className="hero__meta">Kafr El-Sheikh, Egypt</p>

        <div className="hero__actions">
          <a className="button" href={`mailto:${contactEmail}`}>
            Email me
          </a>
          <a className="button button--ghost" href="https://github.com/mhmd-hamdy" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>

      <div className="hero__photo">
        <img src={portrait} alt="Mhmd Hamdy" width="720" height="720" />
      </div>
    </section>
  )
}

function Stack() {
  return (
    <section className="stack container">
      <h2 className="stack__label">What I work with</h2>
      <ul className="stack__list">
        {tools.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
    </section>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project">
      <a className="project__media" href={project.repo} target="_blank" rel="noreferrer">
        <img src={asset(project.image)} alt={`${project.name} screenshot`} loading="lazy" />
      </a>

      <div className="project__body">
        <h3 className="project__name">{project.name}</h3>
        <p className="project__blurb">{project.blurb}</p>

        <ul className="project__stack">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="project__links">
          <a href={project.repo} target="_blank" rel="noreferrer">
            Source
          </a>
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noreferrer">
              Live demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}

function Work() {
  return (
    <section className="section container" id="work">
      <div className="section__head">
        <h2>Work</h2>
        <p>Three things I built end to end, each with its source on GitHub.</p>
      </div>

      <div className="projects">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section container contact" id="contact">
      <h2>Contact</h2>
      <p className="contact__lead">
        The fastest way to reach me is email. I answer in English or Arabic.
      </p>
      <a className="contact__email" href={`mailto:${contactEmail}`}>
        {contactEmail}
      </a>
      <ul className="contact__links">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <Stack />
        <Work />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <p>Built with React and Vite. The source for this page is on GitHub too.</p>
          <a href="https://github.com/mhmd-hamdy/my-pages" target="_blank" rel="noreferrer">
            my-pages
          </a>
        </div>
      </footer>
    </div>
  )
}
