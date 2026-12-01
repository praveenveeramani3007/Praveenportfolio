import React from 'react';
import { ShieldCheck, Activity, TrendingUp, Cpu } from 'lucide-react';

const ProjectMockup = ({ project }) => {
  const renderScene = () => {
    if (project.image) {
      return (
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
        />
      );
    }

    if (project.id === 'deepfake-detection') {
      return (
        <div
          style={{
            height: '100%',
            padding: '16px',
            background:
              'radial-gradient(circle at 20% 20%, rgba(90, 200, 250, 0.2), transparent 55%), linear-gradient(135deg, #07111e 0%, #0d192b 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: '#f5f5f7',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.72rem', color: '#5ac8fa', fontWeight: 700, letterSpacing: '0.06em' }}>
              FORENSIC ENGINE · DUAL-MODAL
            </span>
            <ShieldCheck size={16} color="#30d158" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', margin: '8px 0' }}>
            <div style={{ padding: '10px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(90,200,250,0.25)' }}>
              <div style={{ fontSize: '0.68rem', color: '#a1a1a6' }}>Audio Spectrum</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#5ac8fa', marginTop: '4px' }}>98.4% Sync</div>
            </div>
            <div style={{ padding: '10px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(48,209,88,0.25)' }}>
              <div style={{ fontSize: '0.68rem', color: '#a1a1a6' }}>Frame Variance</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#30d158', marginTop: '4px' }}>Verified</div>
            </div>
          </div>
          <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
            <div style={{ width: '92%', height: '100%', background: 'linear-gradient(90deg, #0a84ff, #5ac8fa, #30d158)' }} />
          </div>
        </div>
      );
    }

    if (project.id === 'stock-predictor') {
      return (
        <div
          style={{
            height: '100%',
            padding: '16px',
            background:
              'radial-gradient(circle at 80% 15%, rgba(94, 92, 230, 0.25), transparent 55%), linear-gradient(135deg, #0b1020 0%, #12172b 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: '#f5f5f7',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.72rem', color: '#a78bfa', fontWeight: 700, letterSpacing: '0.06em' }}>
              SCIKIT-LEARN · FLASK API
            </span>
            <TrendingUp size={16} color="#30d158" />
          </div>
          <svg viewBox="0 0 280 86" style={{ width: '100%', height: '88px' }}>
            <defs>
              <linearGradient id="stockFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#30d158" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#30d158" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M6,68 L48,58 L84,62 L126,38 L164,44 L208,22 L248,26 L274,10 L274,84 L6,84 Z"
              fill="url(#stockFill)"
            />
            <path
              d="M6,68 L48,58 L84,62 L126,38 L164,44 L208,22 L248,26 L274,10"
              fill="none"
              stroke="#30d158"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle cx="274" cy="10" r="4" fill="#30d158" />
          </svg>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#a1a1a6' }}>
            <span>Time-Series Forecast</span>
            <span style={{ color: '#30d158', fontWeight: 600 }}>+14.8% Trend Signal</span>
          </div>
        </div>
      );
    }

    return (
      <div
        style={{
          height: '100%',
          padding: '16px',
          background:
            'radial-gradient(circle at 50% 25%, rgba(10, 132, 255, 0.28), transparent 60%), linear-gradient(135deg, #09090d 0%, #141622 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: '#f5f5f7',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.72rem', color: '#5ac8fa', fontWeight: 700, letterSpacing: '0.06em' }}>
            WEBGL SPATIAL OS · 60 FPS
          </span>
          <Cpu size={16} color="#0a84ff" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #0a84ff, #5e5ce6)',
              display: 'grid',
              placeItems: 'center',
              boxShadow: '0 10px 24px rgba(10, 132, 255, 0.4)',
            }}
          >
            <Activity size={24} color="#fff" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Liquid Glass & Three.js</div>
            <div style={{ fontSize: '0.76rem', color: '#a1a1a6' }}>Spotlight ⌘K · Dock · 3D Telemetry</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          {['React 19', 'Three.js', 'Vite'].map((b) => (
            <span
              key={b}
              style={{
                fontSize: '0.68rem',
                padding: '3px 8px',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.08)',
              }}
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="macos-window-frame">
      <div className="macos-window-bar">
        <div className="traffic-lights">
          <span className="traffic-dot red" />
          <span className="traffic-dot yellow" />
          <span className="traffic-dot green" />
        </div>
        <span className="window-url-pill">{project.id}.app</span>
        <span style={{ width: '28px' }} />
      </div>
      <div className="window-viewport">{renderScene()}</div>
    </div>
  );
};

export default ProjectMockup;
