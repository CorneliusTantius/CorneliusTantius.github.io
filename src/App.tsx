import type { ComponentChildren } from 'preact'
import { useState } from 'preact/hooks'
import './App.css'
import { awards, education, heroContent, languages, projects, workExperience } from './content'
import { Mark } from './Mark'

const shapes = {
  open: 'm9 6 6 6-6 6',
  out: 'M7 17 17 7M8 7h9v9',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2.5v2m0 15v2m9.5-9.5h-2m-15 0h-2m16.2-6.7-1.4 1.4M6.7 17.3l-1.4 1.4m13.4 0-1.4-1.4M6.7 6.7 5.3 5.3',
  moon: 'M20.2 15.2A8.3 8.3 0 0 1 8.8 3.8 8.4 8.4 0 1 0 20.2 15.2Z',
}

function Icon({ name }: { name: keyof typeof shapes }) {
  return <svg className="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={shapes[name]} /></svg>
}

function Section({ id, title, children }: { id: string; title: string; children: ComponentChildren }) {
  return <section id={id} aria-labelledby={`${id}-title`}><h2 id={`${id}-title`}>{title}</h2>{children}</section>
}

function Points({ items }: { items: string[] }) {
  return <ul className="points">{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return <article className={project.picture ? 'card featured' : 'card'}>
    <a className="top" href={project.website ?? project.url} target="_blank" rel="noopener noreferrer">
      <div className="what"><h3>{project.name}</h3><span className="dim">{project.kind}</span></div>
      <Icon name="out" />
    </a>
    <div className="more">
      {project.picture && <img src={project.picture} width="1280" height="640" alt="" />}
      <p>{project.summary}</p>
      <Points items={project.highlights} />
      <p className="dim">{project.tags.join(' · ')}</p>
      {project.website && <div className="picks">
        <a className="button primary" href={project.website} target="_blank" rel="noopener noreferrer">Website</a>
        <a className="button" href={project.url} target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>}
    </div>
  </article>
}

function ThemeButton() {
  const [light, setLight] = useState(document.documentElement.dataset.theme === 'light')

  const toggle = () => {
    const next = !light
    const commit = () => {
      document.documentElement.dataset.theme = next ? 'light' : 'dark'
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#f4f4f5' : '#0d0d0e')
      setLight(next)
    }
    try {
      localStorage.setItem('theme', next ? 'light' : 'dark')
    } catch {
      // The theme still works for this visit when storage is unavailable.
    }
    if ('startViewTransition' in document && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(commit)
    else commit()
  }

  const label = `Switch to ${light ? 'dark' : 'light'} mode`
  return <button className="button quiet square" type="button" onClick={toggle} aria-label={label} title={label}><Icon name={light ? 'moon' : 'sun'} /></button>
}

function App() {
  const { name, title, bio, skills, social } = heroContent

  return <>
    <header className="bar">
      <a className="brand" href="#top">{name}</a>
      <nav aria-label="Sections">
        <a className="button quiet" href="#projects">Projects</a>
        <a className="button quiet" href="#work">Work</a>
        <a className="button quiet" href="#skills">Skills</a>
      </nav>
      <ThemeButton />
    </header>

    <main id="top">
      <div className="hero">
        <div className="intro">
          <h1>{name}</h1>
          <p className="tagline">{title}</p>
          <p className="bio">{bio}</p>
          <div className="picks">
            <a className="button primary" href={`mailto:${social.email}`}>Email me</a>
            <a className="button" href={social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="button" href={social.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
        <Mark />
      </div>

      <Section id="projects" title="Projects">
        <div className="pair">{projects.map((project) => <ProjectCard key={project.name} project={project} />)}</div>
      </Section>

      <Section id="work" title="Work experience">
        {workExperience.map((job, index) => <details key={job.company} className="card" open={index < 3}>
          <summary>
            <i className={index === 0 ? 'light now' : 'light'} aria-hidden="true" />
            <div className="what"><h3>{job.company}</h3><span className="dim">{job.role}</span></div>
            <span className="dim">{job.period}</span>
            <Icon name="open" />
          </summary>
          <div className="more"><Points items={job.description} /></div>
        </details>)}
      </Section>

      <Section id="skills" title="Skills">
        <dl className="rows">
          {skills.map((group) => <div key={group.name} className="line group"><dt>{group.name}</dt><dd>{group.items.join(' · ')}</dd></div>)}
        </dl>
      </Section>

      <Section id="education" title="Education">
        <div className="rows">
          {education.map((edu) => <div key={edu.institution} className="line"><div className="what"><h3>{edu.institution}</h3><span className="dim">{edu.degree} · {edu.description}</span></div><span className="dim">{edu.period}</span></div>)}
        </div>
      </Section>

      <Section id="awards" title="Awards">
        <div className="rows">
          {awards.map((award) => <div key={award.title} className="line"><div className="what"><h3>{award.title}</h3><span className="dim">{award.description}</span></div><span className="dim">{award.year}</span></div>)}
        </div>
      </Section>

      <Section id="languages" title="Languages">
        <dl className="rows">
          {languages.map((language) => <div key={language.name} className="line"><dt>{language.name}</dt><dd>{language.level}</dd></div>)}
        </dl>
      </Section>
    </main>

    <footer className="dim">{name} · {title}</footer>
  </>
}

export default App
