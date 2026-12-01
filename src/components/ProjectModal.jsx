import React, { useEffect } from 'react';
import { X, ExternalLink, Code2, Layers, CheckCircle2 } from 'lucide-react';
import ProjectMockup from './ProjectMockup';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="spotlight-backdrop"
      style={{ alignItems: 'center', padding: '20px' }}
      onClick={onClose}
    >
      <div className="case-modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', marginBottom: '18px' }}>
          <div>
            <span className="project-cat-badge">
              {project.category} · {project.year}
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, letterSpacing: '-0.03em', marginTop: '4px' }}>
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            className="icon-pill-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <ProjectMockup project={project} />

        <p style={{ color: 'var(--text-secondary)', marginTop: '18px', lineHeight: 1.68 }}>
          {project.description}
        </p>

        <div className="arch-pipeline-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', color: 'var(--text-primary)', fontWeight: 600 }}>
            <Layers size={15} /> System Architecture Flow
          </div>
          {project.architecture}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
          {project.highlights.map((item) => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.92rem' }}>
              <CheckCircle2 size={16} color="var(--accent-green)" style={{ flexShrink: 0 }} />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="tag-cluster" style={{ marginBottom: '22px' }}>
          {project.tags.map((tag) => (
            <span className="apple-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-apple-primary"
            >
              Launch Live Demo <ExternalLink size={16} />
            </a>
          )}
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-apple-glass"
          >
            <Code2 size={16} /> View Source Code
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
