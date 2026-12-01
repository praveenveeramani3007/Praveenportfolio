import React, { useState } from 'react';
import SpatialCard3D from '../components/SpatialCard3D';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <div className="page-shell">
      <div className="section-header">
        <span className="eyebrow-pill">Technical Toolkit</span>
        <h1 className="section-title">Skills & Stack.</h1>
        <p className="section-subtitle">
          Languages, frameworks, databases, and tools I use to build complete web and machine
          learning applications.
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="filter-segmented" role="tablist" aria-label="Skill categories">
          <button
            type="button"
            className={`segment-btn ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All Layers
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat.id}
              className={`segment-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.title.split(',')[0].split(' & ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="skills-category-stack">
        {visibleCategories.map((category) => (
          <SpatialCard3D key={category.id} className="skill-group-panel" maxTilt={3}>
            <div className="skill-group-head">
              <div>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.38rem',
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {category.title}
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
                  {category.subtitle}
                </p>
              </div>
              <span className="apple-tag">{category.skills.length} Technologies</span>
            </div>

            <div className="skill-items-grid">
              {category.skills.map((skill) => (
                <div className="skill-tile" key={skill.name}>
                  <div className="skill-tile-top">
                    <i
                      className={`${skill.iconClass} skill-brand-icon`}
                      style={{ color: category.accent }}
                    />
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {skill.level}%
                    </span>
                  </div>

                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{skill.name}</div>
                    <div style={{ fontSize: '0.75rem', color: category.accent, fontWeight: 600, marginTop: '2px' }}>
                      {skill.tag}
                    </div>
                  </div>

                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, flex: 1 }}>
                    {skill.summary}
                  </p>

                  <div className="skill-meter-track">
                    <div
                      className="skill-meter-fill"
                      style={{
                        width: `${skill.level}%`,
                        background: `linear-gradient(90deg, ${category.accent}, var(--accent-cyan))`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SpatialCard3D>
        ))}
      </div>
    </div>
  );
};

export default Skills;
