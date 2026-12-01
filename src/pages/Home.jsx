import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Cpu,
  FileText,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import myImg from '../assets/praveen.png';
import SpatialCard3D from '../components/SpatialCard3D';
import ProjectMockup from '../components/ProjectMockup';
import ProjectModal from '../components/ProjectModal';
import { PROFILE, METRICS, EXPERIENCE, PROJECTS } from '../data/portfolioData';

const Home = () => {
  const [typedText, setTypedText] = useState(PROFILE.typingPhrases[0]);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const phrases = PROFILE.typingPhrases;
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;
    let timeoutId;

    const tick = () => {
      const current = phrases[phraseIndex];
      if (isDeleting) {
        charIndex -= 1;
        setTypedText(current.substring(0, charIndex));
      } else {
        charIndex += 1;
        setTypedText(current.substring(0, charIndex));
      }

      let delay = isDeleting ? 38 : 76;
      if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        delay = 2000;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 360;
      }

      timeoutId = setTimeout(tick, delay);
    };

    timeoutId = setTimeout(tick, 1800);
    return () => clearTimeout(timeoutId);
  }, []);

  const featuredProjects = PROJECTS.slice(0, 2);

  return (
    <div className="page-shell">
      {/* Hero Stage */}
      <section className="hero-grid">
        <div>
          <div className="eyebrow-pill">
            <span className="live-dot" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero-headline">
            Hi, I’m <span className="hero-name-gradient">{PROFILE.name}</span>
            <span className="hero-typed-line">
              {typedText}
              <span className="typed-caret" />
            </span>
          </h1>

          <p className="hero-copy">{PROFILE.tagline}</p>

          <div className="hero-cta-row">
            <Link to="/projects" className="btn-apple-primary">
              <span>Explore Projects</span>
              <ArrowRight size={17} />
            </Link>
            <Link to="/contact" className="btn-apple-glass">
              <span>Contact Me</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="hero-social-row">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
            >
              <i className="fab fa-github" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
            >
              <i className="fab fa-linkedin-in" />
              <span>LinkedIn</span>
            </a>
            <Link to="/resume" className="hero-social-link">
              <FileText size={14} />
              <span>Resume</span>
            </Link>
            <a href={PROFILE.socials.email} className="hero-social-link">
              <i className="fas fa-envelope" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Clean Unobstructed Portrait Card */}
        <div className="portrait-stage">
          <SpatialCard3D className="portrait-card-clean" maxTilt={8}>
            <div className="portrait-image-box">
              <img
                src={myImg}
                alt={PROFILE.name}
                className="portrait-photo-clean"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div className="portrait-caption-bar">
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.98rem' }}>
                  {PROFILE.name}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  MCA Graduate · Sathyabama University
                </div>
              </div>
              <span className="apple-tag" style={{ color: 'var(--accent-green)', borderColor: 'rgba(48, 209, 88, 0.3)' }}>
                8.43 CGPA
              </span>
            </div>
          </SpatialCard3D>
        </div>
      </section>

      {/* Credentials Strip */}
      <section aria-label="Academic and Experience Highlights" className="bento-metrics-grid">
        {METRICS.map((m) => (
          <SpatialCard3D key={m.label} className="bento-metric-card" maxTilt={5}>
            <div className="metric-value-row">
              <span className="metric-value">{m.value}</span>
              <span className="metric-unit">{m.unit}</span>
            </div>
            <div className="metric-label">{m.label}</div>
            <div className="metric-detail">{m.detail}</div>
          </SpatialCard3D>
        ))}
      </section>

      {/* Experience Highlight */}
      <section aria-label="Work Experience">
        {EXPERIENCE.map((exp) => (
          <SpatialCard3D key={exp.company} className="experience-card" maxTilt={3}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="capability-icon-wrap">
                  <Briefcase size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent-blue)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    {exp.type}
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700 }}>
                    {exp.role} · {exp.company}
                  </h2>
                </div>
              </div>
              <span className="apple-tag">{exp.period}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '16px' }}>
              {exp.highlights.map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.94rem', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={16} color="var(--accent-green)" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="tag-cluster">
              {exp.tags.map((tag) => (
                <span className="apple-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </SpatialCard3D>
        ))}
      </section>

      {/* Core Capabilities */}
      <section style={{ marginBottom: '68px' }}>
        <div className="section-header" style={{ marginBottom: '32px' }}>
          <span className="eyebrow-pill">Core Focus</span>
          <h2 className="section-title">Clean Code. Real Impact.</h2>
          <p className="section-subtitle">
            Combining thoughtful user interfaces with dependable backend APIs, relational databases,
            and applied machine learning.
          </p>
        </div>

        <div className="bento-capabilities">
          <SpatialCard3D className="capability-card" maxTilt={5}>
            <div className="capability-icon-wrap">
              <Layers size={20} />
            </div>
            <h3 className="capability-title">Full-Stack Web Apps</h3>
            <p className="capability-copy">
              Responsive web interfaces in React, HTML5, CSS3, and JavaScript integrated with
              Java (Spring Boot), Node.js, REST APIs, and MySQL.
            </p>
          </SpatialCard3D>

          <SpatialCard3D className="capability-card" maxTilt={5}>
            <div className="capability-icon-wrap" style={{ color: 'var(--accent-cyan)' }}>
              <Cpu size={20} />
            </div>
            <h3 className="capability-title">Applied AI & ML</h3>
            <p className="capability-copy">
              Multimodal deepfake verification and stock forecasting models built with Python,
              Deep Learning, Scikit-learn, and Flask APIs.
            </p>
          </SpatialCard3D>

          <SpatialCard3D className="capability-card" maxTilt={5}>
            <div className="capability-icon-wrap" style={{ color: 'var(--accent-green)' }}>
              <ShieldCheck size={20} />
            </div>
            <h3 className="capability-title">Quality & Deployment</h3>
            <p className="capability-copy">
              Hands-on industry internship experience debugging, testing, and shipping reliable
              cross-browser web applications.
            </p>
          </SpatialCard3D>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '26px',
          }}
        >
          <div>
            <span className="eyebrow-pill">Selected Work</span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                marginTop: '10px',
              }}
            >
              Featured Projects
            </h2>
          </div>
          <Link to="/projects" className="btn-apple-glass">
            <span>View All {PROJECTS.length} Projects</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="projects-bento-grid">
          {featuredProjects.map((project) => (
            <SpatialCard3D key={project.id} className="project-showcase-card" maxTilt={4}>
              <ProjectMockup project={project} />

              <div className="project-meta-row">
                <span className="project-cat-badge">{project.category}</span>
                <span className="project-status-badge">{project.status}</span>
              </div>

              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-desc">{project.description}</p>

              <div className="tag-cluster">
                {project.tags.map((tag) => (
                  <span className="apple-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-action-bar">
                <button
                  type="button"
                  className="project-link-btn primary"
                  onClick={() => setSelectedProject(project)}
                >
                  View Details <ArrowUpRight size={15} />
                </button>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn"
                  >
                    Code
                  </a>
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </SpatialCard3D>
          ))}
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
};

export default Home;
