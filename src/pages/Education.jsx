import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';
import SpatialCard3D from '../components/SpatialCard3D';
import { EDUCATION } from '../data/portfolioData';

const Education = () => {
  return (
    <div className="page-shell">
      <div className="section-header">
        <span className="eyebrow-pill">Academic Foundation</span>
        <h1 className="section-title">Education.</h1>
        <p className="section-subtitle">
          Completed computer applications degrees from foundational programming through postgraduate
          web and machine learning development.
        </p>
      </div>

      <div className="edu-stack">
        {EDUCATION.map((edu) => (
          <SpatialCard3D key={edu.degree} className="edu-card" maxTilt={4}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span className="eyebrow-pill" style={{ width: 'fit-content' }}>
                <Calendar size={13} />
                <span>{edu.period}</span>
              </span>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: edu.status === 'Graduated' ? 'var(--accent-green)' : 'var(--text-tertiary)',
                }}
              >
                {edu.status}
              </span>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-blue)', marginBottom: '4px' }}>
                <GraduationCap size={17} />
                <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>{edu.institution}</span>
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.35rem',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  marginBottom: '8px',
                }}
              >
                {edu.degree}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '14px' }}>
                {edu.description}
              </p>
              <div className="tag-cluster">
                {edu.highlights.map((h) => (
                  <span className="apple-tag" key={h}>
                    {h}
                  </span>
                ))}
              </div>
            </div>

            <div className="edu-score-box">
              <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-tertiary)' }}>
                {edu.scoreLabel}
              </div>
              <div className="edu-score-val">{edu.scoreValue}</div>
            </div>
          </SpatialCard3D>
        ))}
      </div>
    </div>
  );
};

export default Education;
