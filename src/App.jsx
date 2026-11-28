import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, Menu, Phone, X } from 'lucide-react';

const Github = ({ size = 20 }) => React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' }, React.createElement('path', { d: 'M12 .5C5.65 .5 .5 5.65 .5 12c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56v-2.2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18.91-.25 1.89-.38 2.87-.38.98 0 1.96.13 2.87.38 2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35 .5 12 .5Z' }));

const Linkedin = ({ size = 20 }) => React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' }, React.createElement('path', { d: 'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0h.01Z' }));

const nav = ['Home', 'Introduction', 'Projects', 'Experience', 'Skills', 'Contact'];

const experiences = [
  {
    role: 'Chairperson, Yoga Club',
    org: 'Sri Ramachandra Institute of Higher Education and Research',
    period: 'Oct 2026 - Present',
    location: 'Chennai, On-site',
    outcomes: ['Lead and coordinate the SRIHER Yoga Club, including event planning and execution.', 'Organise student participation in yoga sessions, awareness programmes and university events.'],
  },
  {
    role: 'Full Stack Developer (SaaS)',
    org: 'Aspiration Cleantech Ventures',
    period: 'May 2026 - Jul 2026',
    location: 'Chennai, Hybrid',
    outcomes: ['Developed and maintained SaaS web applications with responsive interfaces and backend APIs.', 'Integrated databases and implemented authentication and authorisation.'],
  },
  {
    role: 'Digital Marketing Intern',
    org: 'Aspiration Cleantech Ventures',
    period: 'Jun 2026 - Jul 2026',
    location: 'Chennai, Hybrid',
    outcomes: ['Helped plan and run campaigns, social content and email marketing.', 'Did keyword research, basic SEO and campaign performance reporting.'],
  },
  {
    role: 'Data Science Intern',
    org: 'Infotact Solutions',
    period: 'Apr 2026 - Jun 2026',
    location: 'Bengaluru, Remote',
    outcomes: ['Assisted with data collection, preprocessing and exploratory analysis in Python.', 'Visualised trends and developed basic machine learning models.'],
  },
  {
    role: 'Machine Learning Intern',
    org: 'Cognifyz Technologies',
    period: 'Apr 2026 - May 2026',
    location: 'Nagpur, Remote',
    outcomes: ['Assisted with preprocessing, feature engineering and model development.', 'Evaluated model performance and documented results.'],
  },
  {
    role: 'Cyber Security Analyst',
    org: 'Infotact Solutions',
    period: 'May 2025 - Jun 2026',
    location: 'Bengaluru',
    outcomes: ['Helped identify vulnerabilities and monitor security events.', 'Supported vulnerability assessment, network security analysis and documentation.'],
  },
  {
    role: 'Mobile App Developer Intern',
    org: 'Road Pilot',
    period: 'May 2024 - Jul 2024',
    location: 'Uttar Pradesh, Remote',
    outcomes: ['Contributed to the design and development of the Road Pilot mobile app.', 'Took part in debugging, testing and performance work.'],
  },
];

const projects = [
  {
    title: 'AVENZA AI',
    desc: 'Multi-agent RAG assistant with 12 specialist agents that read documents, analyse images and check figures, citing sources and able to run local LLMs through Ollama.',
    tags: ['Next.js', 'Flask', 'ChromaDB', 'RAG'],
    link: 'https://github.com/Shriniketh59/avenza-ai',
  },
  {
    title: 'Longitudinal Brain Tumour Segmentation',
    desc: 'Classifies and segments brain tumours in MRI scans: 94.5% accuracy on 1,600 test images and 0.838 mean Dice on 24 MRI volumes. For research use only.',
    tags: ['PyTorch', 'MONAI', 'FastAPI', 'Next.js'],
    link: 'https://github.com/Shriniketh59/longitudinal-brain-tumour-segmentation',
  },
  {
    title: 'SRIHER Yoga Club Website',
    desc: 'Mobile-first website for the yoga community at Sri Ramachandra Institute of Higher Education and Research.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    link: 'https://github.com/Shriniketh59/sriher-yoga-club',
  },
  {
    title: 'Nova AI',
    category: 'Agentic AI Platform',
    desc: 'Agentic task automation that breaks goals into steps, calls tools and keeps long-term memory in ChromaDB.',
    tags: ['Python', 'RAG', 'Agents', 'LLM'],
    link: 'https://github.com/Shriniketh59/Nova-AI',
  },
  {
    title: 'R-Square Hospitals Journal',
    category: 'Healthcare Web App',
    desc: 'Medical journal workflow with role-based access, reviewer/admin flows, AI search concepts, notifications, and analytics.',
    tags: ['JavaScript', 'React', 'Express', 'Healthcare'],
    link: 'https://github.com/Shriniketh59/R-Square-Hospitals-Journal',
  },
  {
    title: 'Toy Manufacture Forecasting',
    category: 'Predictive Analytics',
    desc: 'Comparative analysis of forecasting models for manufacturing demand, designed as a data science notebook project.',
    tags: ['Jupyter', 'Forecasting', 'ML', 'Analytics'],
    link: 'https://github.com/Shriniketh59/Comparative-Analysis-of-Predictive-Models-for-Toy-Manufacture-Forecasting',
  },
  {
    title: 'AI Aircraft Collision Analysis',
    category: 'Safety AI',
    desc: 'Notebook-based analysis project exploring AI-assisted aircraft collision risk and decision-support concepts.',
    tags: ['Jupyter', 'AI', 'Risk Analysis'],
    link: 'https://github.com/Shriniketh59/AI-Based-Aircraft-Collision-System-Analysis-',
  },
  {
    title: 'Restaurant Demand Forecasting',
    category: 'Operations AI',
    desc: 'AI demand forecasting and inventory optimization concept for food and restaurant service workflows.',
    tags: ['Python', 'Forecasting', 'Optimization'],
    link: 'https://github.com/Shriniketh59/Food-Restaurant-Services---AI-Demand-Forecasting-and-Inventory-Optimization',
  },
  {
    title: 'Citizen Grievance Sentiment System',
    category: 'Public Sector AI',
    desc: 'Classifies public complaints by category and sentiment and forecasts complaint trends.',
    tags: ['Python', 'NLTK', 'BERT'],
    link: 'https://github.com/Shriniketh59/Government-Public-Sector---AI-Driven-Citizen-Grievance-Sentiment-Analysis-System',
  },
  {
    title: 'Machine Learning Tasks',
    category: 'ML Practice Lab',
    desc: 'Collection of machine learning task notebooks for practice, experimentation, and strengthening fundamentals.',
    tags: ['Jupyter', 'Machine Learning', 'Practice'],
    link: 'https://github.com/Shriniketh59/Machine_Learning_Tasks',
  },
  {
    title: 'Student Management System',
    category: 'Java Application',
    desc: 'Java-based student management project focused on CRUD structure, object-oriented design, and data handling.',
    tags: ['Java', 'OOP', 'CRUD'],
    link: 'https://github.com/Shriniketh59/Student-Management-System',
  },
  {
    title: 'DAA Laboratory',
    category: 'Algorithms Lab',
    desc: 'Design and analysis of algorithms laboratory work with C implementations and core algorithm practice.',
    tags: ['C', 'Algorithms', 'DSA'],
    link: 'https://github.com/Shriniketh59/Design-and-analysis-of-algorithm-laboratory-',
  },
  {
    title: 'Small Business Network Vulnerabilities',
    category: 'Cybersecurity Study',
    desc: 'Security analysis project studying common vulnerabilities and defensive considerations in small-business networks.',
    tags: ['Security', 'Networking', 'Research'],
    link: 'https://github.com/Shriniketh59/Some-vulnerabilities-of-small-business-networks',
  },
  {
    title: 'GitHub Profile README',
    category: 'Developer Branding',
    desc: 'Profile repository used to present GitHub identity, technical focus, and developer presence.',
    tags: ['GitHub', 'Profile', 'Portfolio'],
    link: 'https://github.com/Shriniketh59/Shriniketh59',
  },
];


const languageItems = [
  { lang: 'Tamil', level: 'Native proficiency' },
  { lang: 'English', level: 'Intermediate' },
];

const skillGroups = [
  { title: 'Programming', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'C', 'HTML', 'CSS'] },
  { title: 'Advanced AI', items: ['Generative AI', 'LLMs', 'RAG', 'Agentic AI', 'Prompt and Context Engineering', 'MCP', 'NLP'] },
  { title: 'AI frameworks', items: ['PyTorch', 'MONAI', 'TensorFlow', 'scikit-learn', 'XGBoost', 'NLTK', 'Pandas', 'NumPy'] },
  { title: 'Web and tools', items: ['Next.js', 'FastAPI', 'Flask', 'Ollama', 'ChromaDB', 'Whisper', 'Git', 'MySQL'] },
  { title: 'AI tools', items: ['Claude Code', 'OpenAI Codex', 'Google Gemini'] },
  { title: 'Connectors', items: ['GitHub', 'Wispr Flow', 'API Integration'] },
  { title: 'Management', items: ['Leadership', 'Event Management', 'Marketing', 'Team Coordination', 'Communication', 'Planning', 'Documentation', 'Collaboration', 'Presentation', 'Problem Solving'] },
];

const certifications = [
  { name: 'Claude Code 101', issuer: 'Anthropic (Claude Academy)', date: 'Nov 2026' },
  { name: 'Foundations of AI', issuer: 'Microsoft', date: 'Mar 2026' },
  { name: 'Explore Machine Learning using Python', issuer: 'Infosys Springboard', date: 'Feb 2026' },
];

const outputs = {
  'AVENZA AI': [['avenza-sources', 'Answer with cited sources'], ['avenza-flow', 'Diagram redrawn as a flow chart'], ['avenza-files', 'Invoice checked against a contract']],
  'Longitudinal Brain Tumour Segmentation': [['brain-dashboard', 'Study dashboard'], ['brain-segment', 'Tumour subregion segmentation'], ['brain-performance', 'Scores on held-out data']],
  'Restaurant Demand Forecasting': [['food-forecast', 'Forecasts compared with actual sales']],
  'AI Aircraft Collision Analysis': [['aircraft-shap', 'SHAP feature influence']],
  'Machine Learning Tasks': [['ml-importance', 'Feature importance'], ['ml-price', 'Price range against rating']],
};

function ProjectDashboard() {
  const featured = projects.filter((project) => outputs[project.title]);
  const [title, setTitle] = useState(featured[0].title);
  const [shot, setShot] = useState(0);
  const project = featured.find((item) => item.title === title);
  const [file, caption] = outputs[title][shot];

  return (
    <div className="dashboard">
      <div className="dash-list">
        {featured.map((item) => (
          <button type="button" key={item.title} aria-pressed={item.title === title} onClick={() => { setTitle(item.title); setShot(0); }}>
            {item.title}
          </button>
        ))}
      </div>
      <div className="dash-view">
        <a href={`/outputs/${file}.webp`} target="_blank" rel="noreferrer" className="screen">
          <img src={`/outputs/${file}.webp`} alt={`${title}: ${caption}`} />
        </a>
        <div className="shots">
          {outputs[title].map(([id, label], i) => (
            <button type="button" key={id} aria-pressed={i === shot} onClick={() => setShot(i)}>{label}</button>
          ))}
        </div>
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <p className="tags">{project.tags.join(', ')}</p>
        <a className="repo" href={project.link} target="_blank" rel="noreferrer">View code on GitHub <ArrowUpRight size={16} /></a>
      </div>
    </div>
  );
}

function currentPage() {
  const name = window.location.hash.replace('#', '').toLowerCase();
  return nav.find((item) => item.toLowerCase() === name) ?? 'Home';
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [page, setPage] = useState(currentPage);

  useEffect(() => {
    const onHashChange = () => {
      setPage(currentPage());
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <>
      <nav className="nav">
        <a className="brand" href="#home">Shri Niketh R</a>
        <button type="button" className="menu-button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={menuOpen ? 'links open' : 'links'}>
          {nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`} aria-current={item === page ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </div>
      </nav>

      <main>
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

        {page === 'Introduction' && (
        <section>
          <h2>Introduction</h2>
          <video className="intro" src="/intro.mp4" poster="/intro-poster.jpg" controls playsInline preload="metadata" />
        </section>
        )}

        {page === 'Projects' && (
        <section>
          <h2>Projects</h2>
          <ProjectDashboard />
          <h3 className="more">More repositories</h3>
          <ul className="projects">
            {projects.filter((project) => !outputs[project.title]).map((project) => (
              <li key={project.title}>
                <a href={project.link} target="_blank" rel="noreferrer">
                  <h3>{project.title} <ArrowUpRight size={18} /></h3>
                  <p>{project.desc}</p>
                  <span>{project.tags.join(', ')}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        )}

        {page === 'Experience' && (
        <section>
          <h2>Experience</h2>
          <ol className="timeline">
            {experiences.map((exp) => (
              <li key={exp.role + exp.org}>
                <div className="when">{exp.period}</div>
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
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
          <h2 className="certs-title">Certifications</h2>
          <ul className="certs">
            {certifications.map((cert) => (
              <li key={cert.name}><h3>{cert.name}</h3><p>{cert.issuer}, {cert.date}</p></li>
            ))}
          </ul>
        </section>
        )}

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
      </main>

      <footer>Designed and built by Shri Niketh R, 2026</footer>
    </>
  );
}
