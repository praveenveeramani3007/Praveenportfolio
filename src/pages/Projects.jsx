import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Code2 } from 'lucide-react';
import SpatialCard3D from '../components/SpatialCard3D';
import ProjectMockup from '../components/ProjectMockup';
import ProjectModal from '../components/ProjectModal';
import { PROJECTS } from '../data/portfolioData';

const CATEGORIES = ['All', 'AI / ML', 'Cloud & Security', 'Full Stack'];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="page-shell">
      <div className="section-header">
        <span className="eyebrow-pill">Case Studies & Deployments</span>
        <h1 className="section-title">Selected Projects.</h1>
        <p className="section-subtitle">
          Production-minded software spanning multi-modal deepfake forensics, encrypted cloud
          storage, financial ML inference, and 3D spatial interfaces.
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="filter-segmented" role="tablist" aria-label="Filter projects">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              className={`segment-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-bento-grid">
        {filtered.map((project) => (
          <SpatialCard3D key={project.id} className="project-showcase-card" maxTilt={5}>
            <ProjectMockup project={project} />

            <div className="project-meta-row">
              <span className="project-cat-badge">
                {project.category} · {project.year}
              </span>
              <span className="project-status-badge">{project.status}</span>
            </div>

            <div>
              <h2 className="project-card-title">{project.title}</h2>
              <p style={{ fontSize: '0.84rem', color: 'var(--accent-cyan)', marginTop: '4px', fontWeight: 500 }}>
                {project.tagline}
              </p>
            </div>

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

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-btn"
                >
                  <Code2 size={14} /> Source
                </a>
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn"
                  >
                    Live <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </SpatialCard3D>
        ))}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
};

export default Projects;
