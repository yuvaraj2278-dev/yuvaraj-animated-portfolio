import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, BrainCircuit, Cpu, Rocket, GraduationCap, Terminal,
  ExternalLink, Sparkles
} from 'lucide-react'

const GITHUB = 'https://github.com/yuvarajc2025aiml-lab'
const LINKEDIN = 'https://www.linkedin.com/' // Replace with your profile URL
const EMAIL = 'your.email@example.com' // Replace with your email

const projects = [
  {
    number: '01', type: 'AI / COMPUTER VISION', name: 'FitVision',
    description: 'Real-time workout and yoga form correction using pose landmarks, movement analysis and instant feedback.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'ESP32', 'MPU6050'],
    accent: 'mint', icon: '◉'
  },
  {
    number: '02', type: 'AI / PREDICTIVE ANALYTICS', name: 'Customer Purchase Prediction',
    description: 'A machine-learning application that predicts customer purchase behaviour, with an interactive dashboard for exploring results.',
    stack: ['Python', 'Random Forest', 'FastAPI', 'Firebase', 'Chart.js'],
    accent: 'violet', icon: '⌁'
  },
  {
    number: '03', type: 'IOT / EMERGENCY RESPONSE', name: 'Smart Fire Detection',
    description: 'An intelligent fire-alert concept combining sensor inputs, camera-based verification and location-aware emergency notifications.',
    stack: ['Raspberry Pi', 'ESP32-CAM', 'Python', 'IoT', 'GPS'],
    accent: 'orange', icon: '⌁'
  },
  {
    number: '04', type: 'FULL-STACK DEVELOPMENT', name: 'RentEasy',
    description: 'A rental management web application built with a Java backend and relational database.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'HTML', 'CSS'],
    accent: 'blue', icon: '▤'
  }
]

const skills = [
  { group: 'LANGUAGES', items: ['Python', 'C', 'C++', 'Java', 'JavaScript'] },
  { group: 'WEB DEVELOPMENT', items: ['HTML', 'CSS', 'React', 'Tailwind CSS', 'Bootstrap', 'Node.js'] },
  { group: 'AI / ML', items: ['Machine Learning', 'NumPy', 'Pandas', 'Matplotlib', 'OpenCV', 'MediaPipe'] },
  { group: 'TOOLS & DATABASES', items: ['Git', 'GitHub', 'Firebase', 'MongoDB', 'MySQL', 'FastAPI'] }
]

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}

function SectionHeading({ eyebrow, title, detail }) {
  return <div className="section-heading reveal">
    <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
    <h2>{title}</h2>
    {detail && <p>{detail}</p>}
  </div>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [typed, setTyped] = useState('')
  const roles = ['AI & ML student', 'Developer', 'Problem solver']
  useReveal()

  useEffect(() => {
    let role = 0, pos = 0, deleting = false, timer
    const tick = () => {
      const word = roles[role]
      pos += deleting ? -1 : 1
      setTyped(word.slice(0, pos))
      let delay = deleting ? 48 : 88
      if (!deleting && pos === word.length) { deleting = true; delay = 1250 }
      else if (deleting && pos === 0) { deleting = false; role = (role + 1) % roles.length; delay = 350 }
      timer = setTimeout(tick, delay)
    }
    timer = setTimeout(tick, 500)
    return () => clearTimeout(timer)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="navbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">Y<span>.</span></span><span>YUVARAJ<span className="brand-muted"> / PORTFOLIO</span></span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {['About', 'Skills', 'Projects', 'Journey', 'Contact'].map(item =>
          <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
        )}
        <a className="nav-cta" href={GITHUB} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse-dot"/> OPEN TO LEARNING & COLLABORATION</div>
          <p className="hero-intro">HELLO, I'M</p>
          <h1>Yuvaraj <span className="name-accent">C.</span></h1>
          <div className="role-line"><span className="role-prefix">I'M A</span> <span className="typed">{typed}</span><span className="cursor">|</span></div>
          <p className="hero-description">I’m an AI & Machine Learning engineering student who enjoys building useful things with code — from intelligent systems to clean, interactive web experiences.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="#contact">Let's connect <Mail size={16}/></a>
          </div>
          <div className="hero-socials">
            <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail/></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Decorative developer illustration">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="art-card">
            <div className="art-card-top"><span/><span/><span/><small>yuvaraj.dev</small></div>
            <div className="code-lines">
              <p><i>01</i> <b>const</b> developer = {'{'}</p>
              <p><i>02</i> &nbsp; name: <em>'Yuvaraj'</em>,</p>
              <p><i>03</i> &nbsp; field: <em>'AI & ML'</em>,</p>
              <p><i>04</i> &nbsp; build: [</p>
              <p><i>05</i> &nbsp;&nbsp; <em>'Ideas'</em>,</p>
              <p><i>06</i> &nbsp;&nbsp; <em>'Intelligent apps'</em></p>
              <p><i>07</i> &nbsp; ]</p>
              <p><i>08</i> {'}'}</p>
              <p className="code-comment"><i>09</i> // always learning ✦</p>
            </div>
            <div className="art-card-footer"><span><span className="pulse-dot"/> AVAILABLE FOR IDEAS</span><span>v1.0.0</span></div>
          </div>
          <div className="float-chip chip-ai"><BrainCircuit size={17}/> AI / ML</div>
          <div className="float-chip chip-code"><Code2 size={17}/> BUILDING</div>
          <div className="hero-spark"><Sparkles size={22}/></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
        <div className="hero-index">01 — 05</div>
      </section>

      <section className="section-wrap about-section" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious mind. <span className="gradient-text">Builder's mindset.</span></>} detail="A little context about who I am and what drives me."/>
        <div className="about-grid">
          <div className="about-main reveal">
            <div className="about-monogram">YC<span>.</span></div>
            <div><span className="eyebrow">THE PERSON BEHIND THE CODE</span>
              <h3>Turning curiosity into <span className="gradient-text">working projects.</span></h3>
              <p>I'm pursuing a B.E. in Computer Science and Engineering (AI & ML) at Sri Eshwar College of Engineering, Coimbatore. I like understanding how technology works and applying that knowledge to practical problems.</p>
              <p>My interests span machine learning, computer vision, full-stack development and IoT. I learn best by building, experimenting, and improving one iteration at a time.</p>
            </div>
          </div>
          <div className="about-facts reveal">
            <div className="fact"><GraduationCap/><div><small>EDUCATION</small><strong>B.E. CSE — AI & ML</strong><span>Sri Eshwar College of Engineering</span></div></div>
            <div className="fact"><BrainCircuit/><div><small>FOCUS AREA</small><strong>AI / Machine Learning</strong><span>Computer vision · Intelligent systems</span></div></div>
            <div className="fact"><Rocket/><div><small>MY APPROACH</small><strong>Learn by building</strong><span>Projects · Collaboration · Iteration</span></div></div>
          </div>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <SectionHeading eyebrow="MY TOOLKIT" title={<>Skills I use to <span className="gradient-text">make things.</span></>} detail="Technologies and tools I've explored through coursework and projects."/>
        <div className="skills-grid">
          {skills.map((group, i) => <div className="skill-card reveal" key={group.group} style={{transitionDelay: `${i * 90}ms`}}>
            <div className="skill-card-head"><span>0{i+1}</span><h3>{group.group}</h3></div>
            <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
          </div>)}
        </div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <SectionHeading eyebrow="SELECTED WORK" title={<>Ideas turned into <span className="gradient-text">projects.</span></>} detail="A selection of things I've worked on, explored or developed with my teams."/>
        <div className="projects-list">
          {projects.map((project, i) => <article className={`project-card ${project.accent} reveal`} key={project.name} style={{transitionDelay: `${i * 80}ms`}}>
            <div className="project-number">{project.number}</div>
            <div className="project-symbol">{project.icon}</div>
            <div className="project-content">
              <span className="project-type">{project.type}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
            </div>
            <div className="project-arrow"><ArrowUpRight/></div>
          </article>)}
        </div>
        <p className="project-note"><Terminal size={15}/> More experiments and code on <a href={GITHUB} target="_blank" rel="noreferrer">GitHub <ExternalLink size={12}/></a>.</p>
      </section>

      <section className="section-wrap journey-section" id="journey">
        <SectionHeading eyebrow="THE JOURNEY SO FAR" title={<>Learning, building, <span className="gradient-text">growing.</span></>} detail="A few milestones that are shaping my engineering journey."/>
        <div className="timeline">
          <div className="timeline-item reveal"><span className="timeline-point"/><div className="timeline-date">2025 — PRESENT</div><div className="timeline-body"><h3>B.E. CSE (AI & ML)</h3><p>Sri Eshwar College of Engineering, Coimbatore. Exploring computer science fundamentals and applied AI.</p></div></div>
          <div className="timeline-item reveal"><span className="timeline-point"/><div className="timeline-date">PROJECT-DRIVEN LEARNING</div><div className="timeline-body"><h3>Building with teams</h3><p>Working on ideas across computer vision, IoT, predictive analytics and full-stack development.</p></div></div>
          <div className="timeline-item reveal"><span className="timeline-point"/><div className="timeline-date">CONTINUOUSLY</div><div className="timeline-body"><h3>Problem solving</h3><p>Practising data structures and algorithms, strengthening programming fundamentals and learning new tools.</p></div></div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-panel reveal">
          <div className="contact-orb"/>
          <span className="eyebrow"><span className="eyebrow-dot"/> HAVE AN IDEA?</span>
          <h2>Let's build something<br/><span className="gradient-text">meaningful.</span></h2>
          <p>Have a project idea, want to collaborate, or just want to talk tech? My inbox is open.</p>
          <a className="button button-primary" href={`mailto:${EMAIL}?subject=Let's%20connect`}>Say hello <ArrowUpRight size={17}/></a>
          <div className="contact-links"><a href={GITHUB} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href={`mailto:${EMAIL}`}><Mail size={17}/> Email</a></div>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">Y<span>.</span></span></a><span>DESIGNED & BUILT BY YUVARAJ C</span><span>© {new Date().getFullYear()} · KEEP CREATING</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </div>
}