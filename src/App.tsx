import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Smartphone,
  Code2,
  Layers3,
  ShieldCheck,
  Zap,
  BriefcaseBusiness,
  GraduationCap,
  Download,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

type Project = {
  name: string;
  category: string;
  summary: string;
  details: string[];
  stack: string[];
  accent: string;
  mark: string;
};

const projects: Project[] = [
  {
    name: "DJT Fintech",
    category: "Digital lending · Fintech",
    summary:
      "A mobile lending experience designed around secure onboarding, customer verification and loan journeys.",
    details: [
      "Multi-factor authentication and OTP verification flows",
      "Aadhaar/PAN KYC and DigiLocker journey integration",
      "Credit bureau, eligibility and underwriting workflows",
      "UPI mandate experience and secure token handling",
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Redux",
      "REST APIs",
      "Keychain",
      "Firebase",
    ],
    accent: "violet",
    mark: "DF",
  },
  {
    name: "DJTChat",
    category: "Communication · Real-time",
    summary:
      "A cross-platform communication app bringing messaging and audio/video calling into one mobile experience.",
    details: [
      "Real-time chat and conversation interfaces",
      "LiveKit-based audio/video calling integration",
      "Firebase Cloud Messaging and incoming-call handling",
      "WebView integration across Android and iOS",
    ],
    stack: [
      "React Native",
      "TypeScript",
      "LiveKit",
      "FCM",
      "Notifee",
      "WebView",
    ],
    accent: "cyan",
    mark: "DC",
  },
  {
    name: "DJT MyHR",
    category: "HR technology · Workforce",
    summary:
      "An employee-facing HR application supporting attendance and workforce workflows.",
    details: [
      "Employee attendance and HR-focused screens",
      "Location permission and location-aware workflows",
      "Camera and WebView permission handling",
      "Android and iOS application support",
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Geolocation",
      "WebView",
      "iOS",
      "Android",
    ],
    accent: "orange",
    mark: "HR",
  },
  {
    name: "Deerika Hypermart",
    category: "Retail · E-commerce",
    summary:
      "A retail and quick-commerce mobile experience for browsing products and managing orders.",
    details: [
      "Product discovery and shopping workflows",
      "Cart and order-related user journeys",
      "Quick Commerce, Standard and Pick From Store flows",
      "Retailer-focused mobile interface development",
    ],
    stack: ["React Native", "JavaScript", "Redux", "REST APIs", "Android"],
    accent: "green",
    mark: "DH",
  },
  {
    name: "Airtel Thanks",
    category: "Telecom · Payments",
    summary:
      "Contributed to mobile UI and performance improvements for a large-scale customer application.",
    details: [
      "React Native and JavaScript UI development",
      "Payments-related customer journeys",
      "UI responsiveness and performance improvements",
      "Collaboration within an established mobile product team",
    ],
    stack: ["React Native", "JavaScript", "Android", "REST APIs"],
    accent: "red",
    mark: "AT",
  },
  {
    name: "Airtel Mitra",
    category: "Fintech · Customer onboarding",
    summary:
      "Worked on merchant and customer onboarding workflows for Airtel Payments Bank.",
    details: [
      "Open account and customer onboarding experience",
      "KYC-related screens and workflow integration",
      "MVVM-oriented application development practices",
      "Android application feature development",
    ],
    stack: ["Android", "Java", "Kotlin", "MVVM", "REST APIs"],
    accent: "pink",
    mark: "AM",
  },
];

const skills = [
  {
    group: "Mobile development",
    items: [
      "React Native",
      "Android",
      "Java",
      "Kotlin",
      "Swift fundamentals",
      "Jetpack Compose",
    ],
  },
  {
    group: "Frontend & state",
    items: [
      "JavaScript",
      "TypeScript",
      "Redux Toolkit",
      "React Navigation",
      "Reanimated",
      "React Native Paper",
    ],
  },
  {
    group: "Integrations",
    items: [
      "REST APIs",
      "Axios",
      "Firebase",
      "Crashlytics",
      "FCM",
      "Socket.IO",
      "Firestore",
      "LiveKit",
    ],
  },
  {
    group: "Quality & delivery",
    items: [
      "Jest",
      "React Native Testing Library",
      "Flipper",
      "Git",
      "Bitbucket",
      "GitHub",
      "Jenkins",
      "CI/CD",
    ],
  },
];

const experience = [
  {
    role: "Senior React Native Developer",
    company: "DJT Corporation & Investments Pvt. Ltd.",
    period: "Dec 2023 – Present",
    points: [
      "Developed and maintained cross-platform mobile experiences across fintech, communication and HR products.",
      "Worked on secure authentication, KYC, lending journeys, real-time communication and native device integrations.",
      "Collaborated on API integration, debugging, release workflows and Android/iOS delivery.",
    ],
  },
  {
    role: "Senior Software Engineer",
    company: "Quess Corp. · Airtel Payments Bank",
    period: "Nov 2022 – Nov 2023",
    points: [
      "Contributed to Airtel Mitra account opening and KYC/onboarding workflows.",
      "Worked on Airtel Thanks React Native UI, payments-related experiences and performance improvements.",
      "Applied MVVM-oriented practices and collaborated with cross-functional teams.",
    ],
  },
  {
    role: "Consultant Developer",
    company: "Infogain · Samsung R&D Institute, Noida",
    period: "Oct 2021 – Oct 2022",
    points: [
      "Contributed to mobile application development in a product engineering environment.",
      "Worked with Android/mobile development practices and cross-functional delivery processes.",
    ],
  },
  {
    role: "Android Developer",
    company: "ISKPRO",
    period: "Aug 2018 – Aug 2021",
    points: [
      "Built and maintained Android application features.",
      "Worked with Java, Android SDK, API integration and mobile UI implementation.",
    ],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">VM</span>
          <span>
            Vikas Mishra<span className="brand-dot">.</span>
          </span>
        </a>
        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse" /> OPEN TO SENIOR MOBILE OPPORTUNITIES
            </div>
            <h1>
              Building mobile
              <br />
              experiences that
              <br />
              <span className="gradient-text">move people forward.</span>
            </h1>
            <p className="hero-lede">
              I'm Vikas Mishra, a mobile application developer focused on
              building reliable, intuitive Android and iOS experiences with
              React Native and native Android technologies.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="button button-ghost" href="#contact">
                Get in touch <Mail size={16} />
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <MapPin size={15} /> Noida, India
              </span>
              <span>
                <BriefcaseBusiness size={15} /> 7+ years in mobile development
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="profile-card">
              <div className="profile-top">
                <span className="window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="profile-label">MOBILE ENGINEER</span>
              </div>
              <div className="profile-monogram">
                VM
                <span className="monogram-glow" />
              </div>
              <div className="profile-name">Vikas Mishra</div>
              <div className="profile-role">Senior React Native Developer</div>
              <div className="profile-divider" />
              <div className="code-line">
                <span>const</span> focus = <b>'Mobile'</b>;
              </div>
              <div className="code-line">
                <span>const</span> platforms = [<b>'iOS'</b>, <b>'Android'</b>];
              </div>
              <div className="code-line">
                <span>return</span> <em>greatExperiences</em>();
              </div>
              <div className="profile-tags">
                <span>React Native</span>
                <span>TypeScript</span>
                <span>Android</span>
              </div>
            </div>
            <div className="float-chip chip-top">
              <Smartphone size={16} /> Android + iOS
            </div>
            <div className="float-chip chip-bottom">
              <ShieldCheck size={16} /> Secure by design
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <ArrowDown size={15} /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="section-wrap intro-section" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="intro-grid">
            <h2>
              Engineering thoughtful
              <br />
              <span className="muted-heading">mobile experiences.</span>
            </h2>
            <div className="intro-content">
              <p className="large-copy">
                I bring 7+ years of mobile application development experience,
                with a focus on React Native and Android engineering.
              </p>
              <p>
                My work spans fintech, e-commerce, telecom, communication and HR
                applications. I enjoy translating complex requirements into
                polished mobile workflows — from secure authentication and API
                integrations to real-time features and production releases.
              </p>
              <div className="stats-row">
                <div>
                  <strong>7+</strong>
                  <span>Years of experience</span>
                </div>
                <div>
                  <strong>6</strong>
                  <span>Featured products</span>
                </div>
                <div>
                  <strong>2</strong>
                  <span>Mobile platforms</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 / TOOLKIT</div>
              <h2>Skills & technologies</h2>
            </div>
            <p>
              The tools I use to design, build, test and ship mobile
              applications.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, i) => (
              <article className="skill-card" key={skill.group}>
                <div className="skill-icon">
                  {i === 0 ? (
                    <Smartphone />
                  ) : i === 1 ? (
                    <Code2 />
                  ) : i === 2 ? (
                    <Layers3 />
                  ) : (
                    <Zap />
                  )}
                </div>
                <h3>{skill.group}</h3>
                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading">
            <div>
              <div className="section-kicker">03 / SELECTED WORK</div>
              <h2>Projects I've worked on</h2>
            </div>
            <p>
              A selection of mobile products across different domains and user
              needs.
            </p>
          </div>
          <div className="projects-grid">
            {projects.map((project, i) => (
              <button
                className="project-card"
                key={project.name}
                onClick={() => setActiveProject(project)}
              >
                <div className={`project-art ${project.accent}`}>
                  <span className="project-number">0{i + 1}</span>
                  <span className="project-mark">{project.mark}</span>
                  <span className="art-orbit" />
                  <span className="art-cross">✳</span>
                </div>
                <div className="project-info">
                  <div className="project-category">{project.category}</div>
                  <div className="project-title-row">
                    <h3>{project.name}</h3>
                    <span className="round-arrow">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                  <p>{project.summary}</p>
                  <div className="project-stack">
                    {project.stack.slice(0, 4).map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
          <p className="project-note">
            Project descriptions are high-level summaries. Detailed
            implementation scope can be discussed during an interview.
          </p>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <div className="section-heading">
            <div>
              <div className="section-kicker">04 / CAREER</div>
              <h2>Experience & education</h2>
            </div>
            <p>
              Growing through product engineering, collaboration and hands-on
              delivery.
            </p>
          </div>
          <div className="experience-layout">
            <div className="timeline">
              {experience.map((job, i) => (
                <article className="timeline-item" key={job.company}>
                  <div className="timeline-marker">
                    {i === 0 ? <BriefcaseBusiness size={16} /> : <span />}
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-period">{job.period}</div>
                    <h3>{job.role}</h3>
                    <div className="timeline-company">{job.company}</div>
                    <ul>
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <aside className="education-card">
              <div className="education-icon">
                <GraduationCap />
              </div>
              <div className="section-kicker">EDUCATION</div>
              <h3>Master of Computer Applications</h3>
              <p>MCA · 2015 – 2017</p>
              <div className="education-line" />
              <h3>Bachelor of Computer Applications</h3>
              <p>BCA · 2012 – 2015</p>
              <div className="education-line" />
              <div className="cert-label">CERTIFICATION</div>
              <h3>React Native Specialization</h3>
              <p>Coursera</p>
            </aside>
          </div>
        </section>

        <section className="closing-section" id="contact">
          <div className="closing-glow" />
          <div className="section-wrap closing-inner">
            <div className="section-kicker">05 / CONTACT</div>
            <h2>
              Have a mobile product
              <br />
              to build? <span>Let's connect.</span>
            </h2>
            <p>
              I'm interested in Senior React Native Developer and Mobile
              Application Developer opportunities.
            </p>
            <div className="contact-actions">
              <a
                className="button button-primary"
                href="mailto:YOUR_EMAIL@example.com"
              >
                {" "}
                <Mail size={17} /> Email me <ArrowUpRight size={16} />
              </a>
              <a
                className="button button-ghost"
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <ExternalLink size={15} />
              </a>
            </div>
            <div className="contact-details">
              <span>
                <MapPin size={15} /> Noida, Uttar Pradesh, India
              </span>
              <span>
                <CheckCircle2 size={15} /> Open to relevant opportunities
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">VM</span>
          <span>
            Vikas Mishra<span className="brand-dot">.</span>
          </span>
        </a>
        <span>
          Designed & built with care · © {new Date().getFullYear()} Vikas Mishra
        </span>
        <div className="social-links">
          <a
            href="https://github.com/"
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={17} />
          </a>
          <a
            href="https://www.linkedin.com/"
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={17} />
          </a>
          <a href="mailto:YOUR_EMAIL@example.com" aria-label="Email">
            <Mail size={17} />
          </a>
        </div>
      </footer>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setActiveProject(null)}
              aria-label="Close"
            >
              <X />
            </button>
            <div className={`modal-mark ${activeProject.accent}`}>
              {activeProject.mark}
            </div>
            <div className="project-category">{activeProject.category}</div>
            <h2 id="modal-title">{activeProject.name}</h2>
            <p>{activeProject.summary}</p>
            <h4>Key areas of contribution</h4>
            <ul>
              {activeProject.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <h4>Technology</h4>
            <div className="project-stack">
              {activeProject.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <p className="modal-disclaimer">
              Details are intentionally generalized to avoid sharing
              confidential product or implementation information.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
