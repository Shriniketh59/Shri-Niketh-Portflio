import React, { useEffect, useRef, useState } from 'react';
import { certifications, projects } from './data.js';
import { ArrowUpRight, Mail, Menu, Phone, Volume2, X } from 'lucide-react';

const Github = ({ size = 20 }) => React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' }, React.createElement('path', { d: 'M12 .5C5.65 .5 .5 5.65 .5 12c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56v-2.2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18.91-.25 1.89-.38 2.87-.38.98 0 1.96.13 2.87.38 2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35 .5 12 .5Z' }));

const Linkedin = ({ size = 20 }) => React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' }, React.createElement('path', { d: 'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0h.01Z' }));

const nav = ['Introduction', 'Home', 'Projects', 'Experience', 'Skills', 'Certifications', 'Contact'];

const languageItems = [
  { lang: 'Tamil', level: 'Native proficiency' },
  { lang: 'English', level: 'Intermediate' },
];

const experiences = [
  {
    role: 'Chairperson, Yoga Club',
    org: 'Sri Ramachandra Institute of Higher Education and Research',
    period: 'Oct 2026 - Present',
    location: 'Chennai, On-site',
    outcomes: ["Lead and coordinate the SRIHER Yoga Club and support the planning and execution of yoga activities and events.", "Organise student participation in yoga sessions, awareness programmes and university events.", "Collaborate with club members and university stakeholders to promote yoga, wellness, discipline and a healthy student lifestyle.", "Take responsibility for team coordination, event planning, communication and club initiatives."],
  },
  {
    role: 'Full Stack Developer (SaaS)',
    org: 'Aspiration Cleantech Ventures',
    period: 'May 2026 - Jul 2026',
    location: 'Chennai, Hybrid',
    outcomes: ["Developed and maintained SaaS web applications using full-stack technologies.", "Built responsive user interfaces and secure backend APIs, integrated databases and implemented authentication and authorisation.", "Debugged, tested and optimised performance with cross-functional teams using Git."],
  },
  {
    role: 'Digital Marketing Intern',
    org: 'Aspiration Cleantech Ventures',
    period: 'Jun 2026 - Jul 2026',
    location: 'Chennai, Hybrid',
    outcomes: ["Assisted in planning and running digital marketing campaigns across online platforms.", "Created and scheduled social media content to improve engagement and brand visibility.", "Researched markets, competitors and keywords, and supported basic SEO.", "Monitored campaign performance with analytics tools and prepared reports."],
  },
  {
    role: 'Data Science Intern',
    org: 'Infotact Solutions',
    period: 'Apr 2026 - Jun 2026',
    location: 'Bengaluru, Remote',
    outcomes: ["Assisted with data collection, preprocessing and exploratory analysis.", "Used Python to clean datasets, visualise trends and develop basic machine learning models.", "Helped improve data quality and generate reports."],
  },
  {
    role: 'Machine Learning Intern',
    org: 'Cognifyz Technologies',
    period: 'Apr 2026 - May 2026',
    location: 'Nagpur, Remote',
    outcomes: ["Assisted with data preprocessing, feature engineering and model development in Python.", "Analysed datasets, evaluated model performance and documented results."],
  },
  {
    role: 'Cyber Security Analyst',
    org: 'Infotact Solutions',
    period: 'May 2025 - Jun 2026',
    location: 'Bengaluru',
    outcomes: ["Assisted in identifying security vulnerabilities and monitoring security events.", "Supported vulnerability assessment, network security analysis and security documentation.", "Gained hands-on experience in risk assessment and incident response."],
  },
  {
    role: 'Mobile App Developer Intern',
    org: 'Road Pilot',
    period: 'May 2024 - Jul 2024',
    location: 'Uttar Pradesh, Remote',
    outcomes: ["Contributed to the design and development of the Road Pilot mobile application.", "Implemented functionality, improved user experience and integrated backend services where required.", "Took part in debugging, testing and performance optimisation."],
  },
];

const skillGroups = [
  { title: 'Programming', about: "Languages used across web apps, machine learning notebooks and algorithm lab work.", items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'C', 'HTML', 'CSS'] },
  { title: 'Advanced AI', about: "Building assistants and agents that retrieve, reason and call tools.", items: ['Generative AI', 'LLMs', 'RAG', 'Agentic AI', 'Prompt and Context Engineering', 'MCP', 'NLP'] },
  { title: 'AI frameworks', about: "Training, evaluating and analysing models.", items: ['PyTorch', 'MONAI', 'TensorFlow', 'scikit-learn', 'XGBoost', 'NLTK', 'Pandas', 'NumPy'] },
  { title: 'Web and tools', about: "Putting models behind usable applications.", items: ['Next.js', 'FastAPI', 'Flask', 'Ollama', 'ChromaDB', 'Whisper', 'Git', 'MySQL'] },
  { title: 'AI tools', about: "Assistants used while building.", items: ['Claude Code', 'OpenAI Codex', 'Google Gemini'] },
  { title: 'Connectors', about: "Linking applications with outside services.", items: ['GitHub', 'Wispr Flow', 'API Integration'] },
  { title: 'Management', about: "Leading the Yoga Club, events and marketing work.", items: ['Leadership', 'Event Management', 'Marketing', 'Team Coordination', 'Communication', 'Planning', 'Documentation', 'Collaboration', 'Presentation', 'Problem Solving'] },
];

// Logos as shown on LinkedIn; a name without one falls back to its initials.
const logos = {
  'Sri Ramachandra Institute of Higher Education and Research': '/logos/sriher.png',
  'Aspiration Cleantech Ventures': '/logos/aspiration.png',
  'Infotact Solutions': '/logos/infotact.png',
  'Cognifyz Technologies': '/logos/cognifyz.png',
  'Road Pilot': '/logos/roadpilot.png',
  'Anthropic (Claude Academy)': '/logos/anthropic.png',
  Microsoft: '/logos/microsoft.png',
  'Infosys Springboard': '/logos/infosys.png',
};

function Logo({ name }) {
  const initials = name.replace(/\(.*\)/, '').split(' ').filter((word) => /^[A-Z]/.test(word)).slice(0, 2).map((word) => word[0]).join('');

  return logos[name]
    ? <img className="logo" src={logos[name]} alt="" />
    : <span className="logo initials" aria-hidden="true">{initials}</span>;
}

function IntroVideo() {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const playWithSound = () => {
    const video = videoRef.current;
    video.muted = false;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  return (
    <section className="intro-screen">
      <h1 className="sr-only">Introduction to Shri Niketh R</h1>
      <video ref={videoRef} src="/intro.mp4" poster="/intro-poster.jpg" controls playsInline muted autoPlay={!reduceMotion} onVolumeChange={(event) => setMuted(event.target.muted)} />
      {muted && <button type="button" className="sound" onClick={playWithSound}><Volume2 size={18} /> Play with sound</button>}
    </section>
  );
}

function currentRoute() {
  const [name, slug] = window.location.hash.replace('#', '').split('/');
  return { page: nav.find((item) => item.toLowerCase() === name) ?? 'Introduction', slug };
}

function Pager({ base, items, index, label }) {
  const previous = items[index - 1];
  const next = items[index + 1];
  const href = (item) => `#${base}${item.slug ?? item.toLowerCase()}`;

  return (
    <div className="pager">
      {previous ? <a href={href(previous)}>Previous: {label(previous)}</a> : <span />}
      {next ? <a className="next" href={href(next)}>Next: {label(next)}</a> : <span />}
    </div>
  );
}

function ProjectList() {
  return (
    <section>
      <h2>Projects</h2>
      <p className="lede">Open a project to read what it does and see its output.</p>
      <ul className="projects">
        {projects.map((project) => (
          <li key={project.slug}>
            <a href={`#projects/${project.slug}`}>
              {project.shots[0]
                ? <img src={`/outputs/${project.shots[0].file}.webp`} alt="" loading="lazy" />
                : <div className="thumb">{project.tags.slice(0, 3).join(', ')}</div>}
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProjectPage({ project }) {
  return (
    <section className="detail">
      <a className="back" href="#projects">All projects</a>
      <h2>{project.title}</h2>
      <p className="lede">{project.summary}</p>
      <ul className="points">{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
      <p className="tags">{project.tags.join(', ')}</p>
      <a className="repo" href={project.link} target="_blank" rel="noreferrer">View code on GitHub <ArrowUpRight size={16} /></a>
      {project.note && <p className="note">{project.note}</p>}
      {(project.shots.length > 0 || project.text.length > 0) && <h3 className="more">Output</h3>}
      {project.shots.map((shot) => (
        <figure key={shot.file}>
          <a href={`/outputs/${shot.file}.webp`} target="_blank" rel="noreferrer">
            <img src={`/outputs/${shot.file}.webp`} alt={`${project.title}: ${shot.caption}`} loading="lazy" />
          </a>
          <figcaption>{shot.caption}</figcaption>
        </figure>
      ))}
      {project.text.map((item) => (
        <figure key={item.caption}>
          <pre>{item.body}</pre>
          <figcaption>{item.caption}</figcaption>
        </figure>
      ))}
    </section>
  );
}

function CertificationList() {
  return (
    <section>
      <h2>Certifications</h2>
      <ul className="certs">
        {certifications.map((cert) => (
          <li key={cert.slug}>
            <a href={`#certifications/${cert.slug}`}>
              <Logo name={cert.issuer} />
              <h3>{cert.name}</h3>
              <p>{cert.issuer}, {cert.date}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CertificationPage({ cert }) {
  return (
    <section className="detail">
      <a className="back" href="#certifications">All certifications</a>
      <Logo name={cert.issuer} />
      <h2>{cert.name}</h2>
      <p className="org">{cert.issuer}, {cert.date}</p>
      <p className="lede">{cert.about}</p>
      <p className="tags">{cert.skills.join(', ')}</p>
      {cert.image && <figure><img src={cert.image} alt={`${cert.name} certificate`} /></figure>}
    </section>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [{ page, slug }, setRoute] = useState(currentRoute);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(currentRoute());
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const project = page === 'Projects' ? projects.find((item) => item.slug === slug) : undefined;
  const cert = page === 'Certifications' ? certifications.find((item) => item.slug === slug) : undefined;

  return (
    <>
      <nav className="nav">
        <a className="brand" href="#introduction">Shri Niketh R</a>
        <button type="button" className="menu-button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={menuOpen ? 'links open' : 'links'}>
          {nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`} aria-current={item === page ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </div>
      </nav>

      <div className={page === 'Home' ? 'backdrop home' : 'backdrop'} aria-hidden="true" />

      <main key={`${page}/${slug ?? ''}`} className={page === 'Home' ? 'scene home' : 'scene'}>
        {page === 'Home' && (
        <section className="about">
          <img src="/profile.png" alt="Shri Niketh R" />
          <div>
            <h1>Shri Niketh R</h1>
            <p className="role">Generative AI and Entrepreneur</p>
            <div className="actions">
              <a className="primary" href="#projects">View projects</a>
              <a href="#contact">Contact me</a>
              <a href="https://github.com/Shriniketh59" target="_blank" rel="noreferrer">GitHub</a>
            </div>
            <h2 className="sub">About me</h2>
            <p>Hello! I am <strong>Shri Niketh R</strong>, a B.Tech student specializing in <strong>Computer Science Engineering (Artificial Intelligence and Data Analytics)</strong> with a strong passion for <strong>Software Engineering, Artificial Intelligence, Machine Learning, Generative AI, and Prompt Engineering</strong>.</p>
            <p>I enjoy building intelligent software solutions that solve real-world problems through technology. My interests span AI-powered applications, full-stack web development, data-driven systems, and modern software engineering practices.</p>
            <p>Throughout my academic journey, I have worked on projects including <strong>NOVA AI</strong>, an <strong>AI-Based Grievance and Complaint Management System</strong>, and research work published in the <strong>R-Square Journal</strong>. These experiences have enhanced my understanding of AI application development, software design, teamwork, and innovation.</p>
            <dl>
              <div><dt>Degree</dt><dd>B.Tech CSE (AI and Data Analytics), CGPA 8.0</dd></div>
              <div><dt>University</dt><dd>Sri Ramachandra Institute of Higher Education and Research</dd></div>
              <div><dt>Batch</dt><dd>2024 to 2028</dd></div>
              <div><dt>Location</dt><dd>Chennai, India</dd></div>
              <div><dt>Languages</dt><dd>{languageItems.map((l) => `${l.lang} (${l.level.replace(' proficiency', '').toLowerCase()})`).join(', ')}</dd></div>
            </dl>
          </div>
        </section>
        )}

        {page === 'Introduction' && <IntroVideo />}

        {page === 'Projects' && (project ? <ProjectPage project={project} /> : <ProjectList />)}

        {page === 'Experience' && (
        <section>
          <h2>Experience</h2>
          <ol className="timeline">
            {experiences.map((exp) => (
              <li key={exp.role + exp.org}>
                <div className="when">{exp.period}</div>
                <Logo name={exp.org} />
                <div>
                  <h3>{exp.role}</h3>
                  <p className="org">{exp.org}, {exp.location}</p>
                  <ul>{exp.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </section>
        )}

        {page === 'Skills' && (
        <section>
          <h2>Skills</h2>
          <div className="skills">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.about}</p>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
        )}

        {page === 'Certifications' && (cert ? <CertificationPage cert={cert} /> : <CertificationList />)}

        {page === 'Contact' && (
        <section>
          <h2>Contact</h2>
          <p className="lede">I am open to software engineering internships, AI and data science opportunities, full-stack projects and collaborations.</p>
          <div className="contact">
            <a href="mailto:shriniketheng@gmail.com"><Mail size={18} /> shriniketheng@gmail.com</a>
            <a href="tel:6369421899"><Phone size={18} /> 6369421899</a>
            <a href="https://linkedin.com/in/shri-niketh-2337b0358" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
            <a href="https://github.com/Shriniketh59" target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
          </div>
        </section>
        )}

        {project && <Pager base="projects/" items={projects} index={projects.indexOf(project)} label={(item) => item.title} />}
        {cert && <Pager base="certifications/" items={certifications} index={certifications.indexOf(cert)} label={(item) => item.name} />}
        {!project && !cert && <Pager base="" items={nav} index={nav.indexOf(page)} label={(item) => item} />}
      </main>
      <footer>Designed and built by Shri Niketh R, 2026</footer>
    </>
  );
}
