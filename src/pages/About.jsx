import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, Code2, GraduationCap, MapPin } from 'lucide-react';
import aboutImg from '../assets/praveen.png';
import SpatialCard3D from '../components/SpatialCard3D';
import { ACHIEVEMENTS, PROFILE } from '../data/portfolioData';

const About = () => {
  return (
    <div className="page-shell">
      <div className="section-header">
        <span className="eyebrow-pill">Background & Experience</span>
        <h1 className="section-title">About Praveen V.</h1>
        <p className="section-subtitle">
          MCA Graduate & Full Stack Web Developer focused on building clean, responsive web
          applications and practical AI-powered solutions.
        </p>
      </div>

      <div className="about-bento-grid">
        <SpatialCard3D className="about-story-card" maxTilt={3}>
          <p>
            Hi, I’m <strong>{PROFILE.name}</strong>, an <strong>MCA Graduate</strong> and Full Stack
            Web Developer with a strong foundation in Computer Applications and real-world industry
            internship experience.
          </p>
          <p>
            I completed my <strong>Bachelor of Computer Applications (BCA)</strong> at{' '}
            <strong>Thiruvalluvar University</strong> (CGPA 7.90) and went on to complete my{' '}
            <strong>Master of Computer Applications (MCA)</strong> at{' '}
            <strong>Sathyabama Institute of Science and Technology, Chennai</strong> with an{' '}
            <strong>8.43 CGPA</strong>.
          </p>
          <p>
            During my internship as a <strong>Web Developer Intern at Pentagon Innovations</strong>{' '}
            (Nov 2025 – Feb 2026), I built responsive, cross-browser web interfaces, integrated
            frontend apps with REST APIs, and participated in debugging, testing, and deployment.
          </p>
          <p>
            My core toolkit spans <strong>React, JavaScript, HTML5, CSS3, Java (Spring Boot),
            Python (Flask & ML), Node.js, and MySQL</strong>. I’m actively looking for full-time
            Web Developer and Software Developer opportunities where I can build reliable products
            and grow with a strong team.
          </p>

          <div
            style={{
              padding: '18px',
              borderRadius: '16px',
              background: 'var(--bg-pill)',
              border: '1px solid var(--border-hairline)',
              marginTop: '4px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '0.88rem', marginBottom: '10px', color: 'var(--accent-blue)' }}>
              <Award size={16} />
              <span>Certifications & Achievements</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {ACHIEVEMENTS.map((ach) => (
                <div key={ach}>• {ach}</div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
            <Link to="/projects" className="btn-apple-primary">
              Explore Projects <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn-apple-glass">
              Contact Me
            </Link>
          </div>
        </SpatialCard3D>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <SpatialCard3D className="portrait-card-clean" maxTilt={7} style={{ maxWidth: '100%' }}>
            <div className="portrait-image-box">
              <img
                src={aboutImg}
                alt={PROFILE.name}
                className="portrait-photo-clean"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div className="portrait-caption-bar">
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>{PROFILE.name}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Full Stack Web Developer
                </div>
              </div>
              <span className="apple-tag">MCA · 8.43</span>
            </div>
          </SpatialCard3D>

          <SpatialCard3D className="capability-card" maxTilt={4}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
              <GraduationCap size={16} color="var(--accent-blue)" />
              <span>MCA Graduate (2024 – 2026) · 8.43 CGPA</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
              <Briefcase size={16} color="var(--accent-cyan)" />
              <span>Former Intern · Pentagon Innovations</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
              <MapPin size={16} color="var(--accent-green)" />
              <span>{PROFILE.location}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
              <Code2 size={16} color="var(--accent-blue)" />
              <span>Open for Web & Software Developer Roles</span>
            </div>
          </SpatialCard3D>
        </div>
      </div>
    </div>
  );
};

export default About;
