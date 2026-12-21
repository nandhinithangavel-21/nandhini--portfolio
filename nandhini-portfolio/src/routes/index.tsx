import { createFileRoute } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";
import {
  ArrowUpRight, BriefcaseBusiness, Check, Code2, Download, ExternalLink,
  Github, GraduationCap, Linkedin, Mail, MapPin, Menu, Monitor, Send, Sparkles,
  X, Cpu, Database, Globe, Layers,
} from "lucide-react";

import resumeAsset from "@/assets/Nandhini-Thangavel-Resume.pdf.asset.json";

const title = "Nandhini Thangavel | Portfolio";
const description =
  "Nandhini Thangavel — aspiring software engineer, AI and web development enthusiast.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const profile = {
  name: 'Nandhini Thangavel',
  role: 'Aspiring Software Engineer',
  email: 'nandhini200602@gmail.com',
  phone: '+91 7200962495',
  location: 'Thottiyam, Trichy, Tamil Nadu',
  linkedin: 'https://www.linkedin.com/in/nandhinithangavel2006',
  github: 'https://github.com/nandhinithangavel-21',
}

const skills = [
  { title: 'Programming', icon: Code2, items: ['Python', 'Java', 'JavaScript'] },
  { title: 'Frontend', icon: Monitor, items: ['HTML', 'CSS', 'React.js'] },
  { title: 'Backend & APIs', icon: Layers, items: ['Node.js', 'Express.js', 'REST APIs'] },
  { title: 'AI & Machine Learning', icon: Cpu, items: ['Machine Learning', 'NLP', 'AI Application Development', 'Streamlit'] },
  { title: 'Databases & Tools', icon: Database, items: ['SQL', 'MongoDB', 'Git'] },
  { title: 'Core Concepts', icon: Globe, items: ['OOP', 'SDLC', 'Agile', 'Debugging', 'Performance Optimization'] },
]

const projects = [
  {
    number: '01',
    title: 'AI Resume Analyzer',
    type: 'AI · NLP · Web Application',
    description: 'An AI-based resume screening application that extracts text from PDF resumes and evaluates candidates against job requirements.',
    details: ['PDF text extraction and resume processing', 'Skill and content analysis using Python and NLP', 'Streamlit interface to upload resumes and view evaluation results'],
    stack: ['Python', 'NLP', 'Machine Learning', 'Streamlit'],
    icon: Sparkles,
  },
  {
    number: '02',
    title: 'IoT-Based Hostel Food Wastage Monitoring System',
    type: 'IoT · Data Monitoring · Dashboard',
    description: 'An IoT-based system designed to monitor hostel food waste using sensor data and display information through a dashboard.',
    details: ['Load Cell and HX711 sensor module for waste measurement', 'ESP8266 NodeMCU transmits readings over Wi-Fi', 'Dashboard displays food-waste data, reports and high-waste alerts'],
    stack: ['ESP8266', 'Load Cell', 'HX711', 'Node.js', 'MongoDB'],
    icon: Cpu,
  }
]

const experience = [
  {
    role: 'AI Intern',
    company: 'Prime Vector Private Limited',
    period: '2026',
    points: [
      'Worked with Artificial Intelligence and Machine Learning concepts, including data processing and model analysis.',
      'Developed an AI Resume Analyzer using Python and AI technologies.',
      'Applied Python libraries for document processing and text analysis.',
    ],
  },
]

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const navItems = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact']

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="portfolio">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">N</span><span>Nandhini Thangavel</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse-dot" /> OPEN TO OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Nandhini<br /><span>Thangavel.</span></h1>
            <h2 className="hero-role">Aspiring Software Engineer <span className="role-divider">/</span> AI & Web Development</h2>
            <p className="hero-description">I enjoy building practical digital solutions with code, exploring AI technologies, and turning ideas into useful applications.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href={resumeAsset.url} download="Nandhini-Thangavel-Resume.pdf">Download resume <Download size={16} /></a>
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
              <span className="social-line" />
              <span className="location"><MapPin size={15} /> Tamil Nadu, India</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-glow" />
            <div className="profile-card">
              <div className="profile-card-top"><span>PROFILE / 2026</span><span className="card-status">● AVAILABLE</span></div>
              <div className="avatar-placeholder"><span>N</span><div className="avatar-spark">✦</div></div>
              <h3>Nandhini Thangavel</h3>
              <p>Computer Science Engineer</p>
              <div className="profile-card-line" />
              <div className="mini-stats">
                <div><strong>8.15</strong><span>CGPA</span></div>
                <div><strong>02</strong><span>PROJECTS</span></div>
                <div><strong>2027</strong><span>GRADUATION</span></div>
              </div>
              <div className="floating-chip chip-code"><Code2 size={15} /> Building with code</div>
              <div className="floating-chip chip-ai"><Sparkles size={15} /> Exploring AI</div>
            </div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="01 / ABOUT ME" title="A little about me." subtitle="Curious by nature. Building with purpose." />
          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">I'm a Computer Science and Engineering student with an interest in <span>software development, AI, and data-driven applications.</span></p>
              <p className="muted-copy">I have hands-on project experience with Python, web technologies, machine learning concepts and IoT systems. I enjoy learning new tools, solving problems, and creating applications that address real-world needs.</p>
              <p className="muted-copy">I'm currently preparing for opportunities where I can contribute, learn from experienced teams, and grow as a software professional.</p>
            </div>
            <div className="about-facts">
              <div className="fact-card"><GraduationCap /><span>EDUCATION</span><strong>B.E. Computer Science</strong><small>2023 — 2027</small></div>
              <div className="fact-card"><MapPin /><span>BASED IN</span><strong>Thottiyam, Trichy</strong><small>Tamil Nadu, India</small></div>
              <div className="fact-card"><Sparkles /><span>INTERESTS</span><strong>AI · Web · Software</strong><small>Always learning</small></div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <SectionHeading eyebrow="02 / TOOLKIT" title="Skills & technologies." subtitle="Tools and concepts I use and continue to develop." />
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }, index) => (
              <article className="skill-card" key={title} style={{ '--delay': `${index * 70}ms` } as CSSProperties}>
                <div className="skill-card-head"><span className="skill-icon"><Icon size={19} /></span><span className="skill-index">0{index + 1}</span></div>
                <h3>{title}</h3>
                <div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <SectionHeading eyebrow="03 / EXPERIENCE" title="Where I've learned." subtitle="Practical exposure through internship experience." />
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-marker"><BriefcaseBusiness size={18} /></div>
                <div className="timeline-content">
                  <div className="timeline-top"><div><h3>{item.role}</h3><p>{item.company}</p></div><span className="period">{item.period}</span></div>
                  <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="04 / SELECTED WORK" title="Projects I've built." subtitle="A couple of projects where I explored ideas through technology." />
          <div className="projects-grid">
            {projects.map(({ number, title, type, description, details, stack, icon: Icon }) => (
              <article className="project-card" key={number}>
                <div className="project-top"><span className="project-number">{number} / PROJECT</span><span className="project-icon"><Icon size={21} /></span></div>
                <span className="project-type">{type}</span>
                <h3>{title}</h3>
                <p className="project-description">{description}</p>
                <ul className="project-details">{details.map(detail => <li key={detail}>{detail}</li>)}</ul>
                <div className="tag-list">{stack.map(item => <span className="tag" key={item}>{item}</span>)}</div>
                <div className="project-bottom"><span>FEATURED PROJECT</span><ArrowUpRight size={18} /></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap education-section" id="education">
          <SectionHeading eyebrow="05 / EDUCATION & RECOGNITION" title="Learning and growing." subtitle="My academic background and a few milestones." />
          <div className="education-grid">
            <article className="education-card">
              <div className="education-icon"><GraduationCap size={22} /></div>
              <span className="period">2023 — 2027</span>
              <h3>B.E. Computer Science and Engineering</h3>
              <p>Vivekanandha College of Technology for Women</p>
              <div className="education-score"><strong>8.15</strong><span>/ 10.00 CGPA · Pursuing</span></div>
            </article>
            <article className="education-card">
              <div className="education-icon"><GraduationCap size={22} /></div>
              <span className="period">2022 — 2023</span>
              <h3>Higher Secondary (12th)</h3>
              <p>Govt. Hr. Sec. School</p>
              <div className="education-score"><strong>69%</strong><span>PERCENTAGE</span></div>
            </article>
            <article className="education-card">
              <div className="education-icon"><GraduationCap size={22} /></div>
              <span className="period">SECONDARY EDUCATION</span>
              <h3>Secondary Education (10th)</h3>
              <p>Kongu Hr. Sec. School</p>
            </article>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-orb" />
            <div className="contact-content">
              <span className="eyebrow">06 / CONTACT</span>
              <h2>Have an opportunity<br />or idea in mind?</h2>
              <p>I'm open to connecting about internships, fresher roles, projects, and learning opportunities.</p>
              <div className="contact-actions">
                <a className="button button-primary" href={`mailto:${profile.email}?subject=Hello%20Nandhini`}>Say hello <Send size={16} /></a>
                <button className="button button-ghost" onClick={copyEmail}>{copied ? <Check size={16} /> : <Mail size={16} />}{copied ? 'Email copied' : 'Copy email'}</button>
              </div>
            </div>
            <div className="contact-details">
              <span>GET IN TOUCH</span>
              <a href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={15} /></a>
              <a href={`tel:${profile.phone}`}>{profile.phone} <ArrowUpRight size={15} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={14} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ExternalLink size={14} /></a>
              <p><MapPin size={14} /> {profile.location}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <p>Building thoughtful digital solutions through technology. <span>© 2026 Nandhini Thangavel</span></p>
        <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={14} /></a>
      </footer>
    </div>
  )
}

