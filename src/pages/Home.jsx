import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  FileText,
  Terminal,
} from 'lucide-react';
import myImg from '../assets/my_img.jpg.jpeg';
import SpatialCard3D from '../components/SpatialCard3D';
import ProjectMockup from '../components/ProjectMockup';
import ProjectModal from '../components/ProjectModal';
import { PROFILE, METRICS, PROJECTS } from '../data/portfolioData';

const Home = () => {
  const [typedText, setTypedText] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const phrases = PROFILE.typingPhrases;
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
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

      let delay = isDeleting ? 42 : 82;
      if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        delay = 1900;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 420;
      }

      timeoutId = setTimeout(tick, delay);
    };

    tick();
    return () => clearTimeout(timeoutId);
  }, []);

  const featuredProjects = PROJECTS.slice(0, 2);

  return (
    <div className="page-shell">
      {/* Hero Keynote Stage */}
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
            <Link to="/resume" className="btn-apple-glass">
              <FileText size={16} />
              <span>View Resume</span>
            </Link>
            <Link to="/contact" className="btn-apple-glass">
              <span>Contact Me</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="hero-social-strip">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
            >
              <i className="fab fa-github" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
            >
              <i className="fab fa-linkedin-in" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
            >
              <i className="fab fa-instagram" />
              <span>Instagram</span>
            </a>
            <a href={PROFILE.socials.email} className="social-chip">
              <i className="fas fa-envelope" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Interactive 3D Spatial Portrait Hardware Frame */}
        <div className="spatial-portrait-stage">
          <SpatialCard3D className="portrait-hardware-frame" maxTilt={11}>
            <div className="floating-z-chip top-left">
              <Sparkles size={14} color="var(--accent-cyan)" />
              <span>MCA · 8.43 CGPA</span>
            </div>

            <div className="floating-z-chip mid-right">
              <Terminal size={14} color="var(--accent-blue)" />
              <span>Full Stack + AI/ML</span>
            </div>

            <div className="portrait-screen">
              <img
                src={myImg}
                alt={PROFILE.name}
                className="portrait-photo"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <div className="portrait-overlay-gradient" />

              <div className="portrait-hud-bottom">
                <div className="hud-row">
                  <div>
                    <div className="hud-name">{PROFILE.name}</div>
                    <div className="hud-role">Sathyabama University · Chennai</div>
                  </div>
                  <span className="hud-badge">READY</span>
                </div>
              </div>
            </div>
          </SpatialCard3D>
        </div>
      </section>

      {/* Apple / MNC Engineering Metrics Strip */}
      <section aria-label="Engineering Impact Metrics" className="bento-metrics-grid">
        {METRICS.map((m) => (
          <SpatialCard3D key={m.label} className="bento-metric-card" maxTilt={6}>
            <div className="metric-value-row">
              <span className="metric-value">{m.value}</span>
              <span className="metric-unit">{m.unit}</span>
            </div>
            <div className="metric-label">{m.label}</div>
            <div className="metric-detail">{m.detail}</div>
          </SpatialCard3D>
        ))}
      </section>

      {/* Core Engineering Pillars */}
      <section style={{ marginBottom: '72px' }}>
        <div className="section-header" style={{ marginBottom: '36px' }}>
          <span className="eyebrow-pill">Architecture & Craft</span>
          <h2 className="section-title">Built with Enterprise Precision.</h2>
          <p className="section-subtitle">
            Combining human-centric spatial UI polish with deterministic backend reliability and
            applied machine learning.
          </p>
        </div>

        <div className="bento-capabilities">
          <SpatialCard3D className="capability-card" maxTilt={6}>
            <div className="capability-icon-wrap">
              <Layers size={22} />
            </div>
            <h3 className="capability-title">Full-Stack Web Platforms</h3>
            <p className="capability-copy">
              End-to-end systems crafted with React, Angular, Node.js, and relational MySQL
              schemas — built for speed, clean state, and production resilience.
            </p>
          </SpatialCard3D>

          <SpatialCard3D className="capability-card" maxTilt={6}>
            <div className="capability-icon-wrap" style={{ color: 'var(--accent-cyan)' }}>
              <Cpu size={22} />
            </div>
            <h3 className="capability-title">Applied AI & ML Pipelines</h3>
            <p className="capability-copy">
              Multi-modal deepfake detection and Scikit-learn predictive analytics exposed through
              low-latency Python & Flask inference services.
            </p>
          </SpatialCard3D>

          <SpatialCard3D className="capability-card" maxTilt={6}>
            <div className="capability-icon-wrap" style={{ color: 'var(--accent-green)' }}>
              <ShieldCheck size={22} />
            </div>
            <h3 className="capability-title">Security & Cloud Integrity</h3>
            <p className="capability-copy">
              Encrypted cloud vaults, access-controlled relational storage, and deterministic
              verification workflows engineered with security first.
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
            marginBottom: '28px',
          }}
        >
          <div>
            <span className="eyebrow-pill">Selected Work</span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 3.4vw, 2.5rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                marginTop: '10px',
              }}
            >
              Featured Case Studies
            </h2>
          </div>
          <Link to="/projects" className="btn-apple-glass">
            <span>View All {PROJECTS.length} Projects</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="projects-bento-grid">
          {featuredProjects.map((project) => (
            <SpatialCard3D key={project.id} className="project-showcase-card" maxTilt={5}>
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
                  Inspect Architecture <ArrowUpRight size={15} />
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
