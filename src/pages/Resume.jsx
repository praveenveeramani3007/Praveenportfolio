import React from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import SpatialCard3D from '../components/SpatialCard3D';

const Resume = () => {
  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

  return (
    <div className="page-shell">
      <div className="section-header">
        <span className="eyebrow-pill">Curriculum Vitae</span>
        <h1 className="section-title">Resume & Credentials.</h1>
        <p className="section-subtitle">
          Preview my full engineering resume directly in the browser or download a copy for your
          hiring team.
        </p>
      </div>

      <SpatialCard3D className="resume-window" maxTilt={2}>
        <div
          className="macos-window-bar"
          style={{
            borderRadius: '14px',
            border: '1px solid var(--border-hairline)',
            height: '46px',
            padding: '0 16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="traffic-lights">
              <span className="traffic-dot red" />
              <span className="traffic-dot yellow" />
              <span className="traffic-dot green" />
            </div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem', fontWeight: 600 }}>
              <FileText size={15} color="var(--accent-blue)" />
              Praveen_V_Resume.pdf
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn"
            >
              Open Tab <ExternalLink size={14} />
            </a>
            <a href={resumeUrl} download className="project-link-btn primary">
              <Download size={14} /> Download PDF
            </a>
          </div>
        </div>

        <div className="resume-iframe-box">
          <iframe
            src={resumeUrl}
            width="100%"
            height="100%"
            title="Praveen V Resume"
            style={{ border: 'none' }}
          />
        </div>
      </SpatialCard3D>
    </div>
  );
};

export default Resume;
