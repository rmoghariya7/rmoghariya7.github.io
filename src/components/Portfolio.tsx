import { company, education, profile, resume } from "@/data/resume";
import Ask from "./Ask";
import PortraitLens from "./PortraitLens";
import SideNav from "./SideNav";
import ThemeToggle from "./ThemeToggle";

// The portrait lens is written in the languages and tools from the skills list.
const codeText = resume.skills
  .slice(0, 5)
  .map(([, items]) => items.replace(/\(.*?\)/g, "").replace(/[,\s]+/g, " "))
  .join(" ")
  .concat(" ");

const slug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** One line of "work" shown above an answer, like a coding assistant reading a file. */
function Step({ verb, target, note }: { verb: string; target: string; note?: string }) {
  return (
    <p className="step">
      <b>{verb}</b> <span>{target}</span>
      {note && <em>{note}</em>}
    </p>
  );
}

export default function Portfolio() {
  return (
    <div className="app" id="top">
      <header className="titlebar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <a href="#top" className="brand">
          <span className="mark" aria-hidden="true">
            &gt;_
          </span>
          <span className="name">{profile.name}</span>
        </a>
        <ul className="reach">
          <li>
            <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
              <Icon path="M4 6h16v12H4zM4 7l8 6 8-6" />
            </a>
          </li>
          <li>
            <a href={profile.phoneHref} aria-label="Call" title="Call">
              <Icon path="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z" />
            </a>
          </li>
          {/* Left out on phones to keep room for the name. */}
          <li className="extra">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <Icon path="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" />
            </a>
          </li>
        </ul>
        <a className="resume-link" href={profile.resume} download={profile.resumeFileName}>
          Resume
        </a>
        <ThemeToggle />
      </header>

      <aside className="sidebar">
        <SideNav />
        <div className="me">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={profile.photo} alt="" width={36} height={36} />
          <p>
            {profile.name}
            <span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </span>
          </p>
        </div>
      </aside>

      <main className="chat">
        <div className="thread">
          <section id="about" className="turn">
            <p className="prompt">Who is Rahul?</p>
            <Step verb="Read" target={profile.resumeFileName} />

            <div className="intro">
              <div className="intro-text">
                <h1>{profile.name}</h1>
                <p className="role">{profile.title}</p>
                <p className="summary">{resume.summary}</p>
                <a className="button" href={profile.resume} download={profile.resumeFileName}>
                  Download resume
                </a>
                <ul className="quick">
                  <li>
                    <a href={`mailto:${profile.email}`}>Email</a>
                  </li>
                  <li>
                    <a href={profile.phoneHref}>Call</a>
                  </li>
                  <li>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href={profile.github} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>
              <PortraitLens src={profile.photo} name={profile.name} code={codeText} />
            </div>
          </section>

          <section id="experience" className="turn">
            <h2 className="prompt">Where has he worked?</h2>
            <Step verb="Read" target="experience" note={`${resume.experience.length} highlights`} />
            <h3>{company.name}</h3>
            <p className="meta">
              {company.role}, {company.period}
            </p>
            <ul className="done">
              {resume.experience.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>

          <section id="projects" className="turn">
            <h2 className="prompt">Show me his projects</h2>
            <Step verb="Searched" target="projects" note={`${resume.projects.length} found`} />
            {resume.projects.map((project) => (
              <article key={project.name} className="project">
                <h3>{project.name}</h3>
                <p className="meta">
                  {project.role}, {project.domain}
                </p>
                <p>{project.summary}</p>
                <ul className="tech" aria-label="Technologies">
                  {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <details>
                  <summary>
                    <b>What he did</b>
                    <span>{slug(project.name)}.md</span>
                    <em>+{project.points.length}</em>
                  </summary>
                  <ul className="diff">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </details>
              </article>
            ))}
          </section>

          <section id="skills" className="turn">
            <h2 className="prompt">What are his skills?</h2>
            <Step verb="Listed" target="skills" note={`${resume.skills.length} groups`} />
            <dl className="skills">
              {resume.skills.map(([group, items]) => (
                <div key={group}>
                  <dt>{group}</dt>
                  <dd>{items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="education" className="turn">
            <h2 className="prompt">Where did he study?</h2>
            <Step verb="Read" target="education" />
            <h3>{education.school}</h3>
            <p className="meta">{education.university}</p>
            <p>{education.degree}</p>
            <p className="meta">
              {education.period}, {education.score}
            </p>
          </section>

          <section id="contact" className="turn">
            <h2 className="prompt">How can I contact him?</h2>
            <Step verb="Read" target="contact" />
            <ul className="contact">
              <li>
                <span>Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span>Phone</span>
                <a href={profile.phoneHref}>{profile.phone}</a>
              </li>
              <li>
                <span>LinkedIn</span>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  linkedin.com/in/rmoghariya7
                </a>
              </li>
              <li>
                <span>GitHub</span>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  github.com/rmoghariya7
                </a>
              </li>
              <li>
                <span>Resume</span>
                <a href={profile.resume} download={profile.resumeFileName}>
                  Download PDF
                </a>
              </li>
            </ul>
          </section>
        </div>

        <Ask />
      </main>
    </div>
  );
}
