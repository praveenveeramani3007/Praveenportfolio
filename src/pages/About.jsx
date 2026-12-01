import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, GraduationCap, Code2, Sparkles } from 'lucide-react';
import aboutImg from '../assets/my_img.jpg.jpeg';
import SpatialCard3D from '../components/SpatialCard3D';
import { PROFILE } from '../data/portfolioData';

const About = () => {
  return (
    <div className="page-shell">
      <div className="section-header">
        <span className="eyebrow-pill">Biography & Engineering Mindset</span>
        <h1 className="section-title">About Praveen V.</h1>
        <p className="section-subtitle">
          Full-stack software developer combining academic rigor with hands-on execution across
          web platforms, databases, and applied machine learning.
        </p>
      </div>

      <div className="about-bento-grid">
        <SpatialCard3D className="about-story-card" maxTilt={4}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-blue)', fontWeight: 600, fontSize: '0.88rem' }}>
            <Sparkles size={16} />
            <span>ENGINEERING PROFILE</span>
          </div>

          <p>
            Hi, I’m <strong>{PROFILE.name}</strong>, a passionate Full Stack Web Developer with a
            strong computer science foundation and a drive to architect reliable, user-focused
            software applications.
          </p>
          <p>
            I completed my undergraduate BCA degree at <strong>Thiruvalluvar University</strong>,
            where I discovered my enthusiasm for modern web development and hands-on engineering
            projects.
          </p>
          <p>
            My technical stack spans both frontend and backend — crafting responsive, spatial-grade
            interfaces with <strong>React, Angular, HTML5, and CSS3</strong>, and building scalable
            backends with <strong>Node.js, Python, Java, MongoDB, and MySQL</strong>.
          </p>
          <p>
            Currently pursuing my postgraduate <strong>MCA at Sathyabama University</strong> (8.43
            CGPA), I’m actively seeking <strong>Software Engineering</strong> and{' '}
            <strong>Full Stack Development</strong> roles where I can contribute to high-impact
            products.
          </p>

          <div className="bento-metrics-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', margin: '12px 0 6px' }}>
            <div style={{ padding: '16px', borderRadius: '16px', background: 'var(--bg-pill)', border: '1px solid var(--border-hairline)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 800, color: 'var(--accent-blue)' }}>4+</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Shipped Projects</div>
            </div>
            <div style={{ padding: '16px', borderRadius: '16px', background: 'var(--bg-pill)', border: '1px solid var(--border-hairline)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>8.43</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>MCA CGPA</div>
            </div>
            <div style={{ padding: '16px', borderRadius: '16px', background: 'var(--bg-pill)', border: '1px solid var(--border-hairline)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 800, color: 'var(--accent-green)' }}>100%</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Dedication</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
            <Link to="/projects" className="btn-apple-primary">
              Explore My Work <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn-apple-glass">
              Get in Touch
            </Link>
          </div>
        </SpatialCard3D>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <SpatialCard3D className="portrait-hardware-frame" maxTilt={10} style={{ maxWidth: '100%' }}>
            <div className="portrait-screen">
              <img
                src={aboutImg}
                alt={PROFILE.name}
                className="portrait-photo"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <div className="portrait-overlay-gradient" />
              <div className="portrait-hud-bottom">
                <div className="hud-name">{PROFILE.name}</div>
                <div className="hud-role">Full Stack & AI Systems Builder</div>
              </div>
            </div>
          </SpatialCard3D>

          <SpatialCard3D className="capability-card" maxTilt={5}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.92rem' }}>
              <MapPin size={16} color="var(--accent-blue)" />
              <span>{PROFILE.location}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.92rem' }}>
              <GraduationCap size={16} color="var(--accent-cyan)" />
              <span>MCA · Sathyabama University</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.92rem' }}>
              <Code2 size={16} color="var(--accent-green)" />
              <span>Open for SDE & Full-Stack Intern/FT Roles</span>
            </div>
          </SpatialCard3D>
        </div>
      </div>
    </div>
  );
};

export default About;
