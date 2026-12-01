import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Home,
  User,
  Cpu,
  FolderGit2,
  GraduationCap,
  FileText,
  Mail,
  Sun,
  Moon,
  Copy,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

const CommandPalette = ({ isOpen, onClose, theme, onToggleTheme, onNotify }) => {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const navigate = useNavigate();

  const commands = useMemo(() => {
    const navCommands = [
      { id: 'nav-home', section: 'Navigation', label: 'Overview / Home', sub: 'Spatial 3D Keynote Stage', icon: Home, action: () => navigate('/') },
      { id: 'nav-about', section: 'Navigation', label: 'About Praveen', sub: 'Engineering philosophy & background', icon: User, action: () => navigate('/about') },
      { id: 'nav-skills', section: 'Navigation', label: 'Skills & Stack', sub: 'Frontend, Backend, AI/ML & DevOps', icon: Cpu, action: () => navigate('/skills') },
      { id: 'nav-projects', section: 'Navigation', label: 'Projects Showcase', sub: 'Case studies & live deployments', icon: FolderGit2, action: () => navigate('/projects') },
      { id: 'nav-edu', section: 'Navigation', label: 'Education Timeline', sub: 'MCA 8.43 CGPA · BCA 7.9 CGPA', icon: GraduationCap, action: () => navigate('/education') },
      { id: 'nav-resume', section: 'Navigation', label: 'Resume Preview', sub: 'View or download PDF', icon: FileText, action: () => navigate('/resume') },
      { id: 'nav-contact', section: 'Navigation', label: 'Contact & Hire', sub: 'Send direct inquiry', icon: Mail, action: () => navigate('/contact') },
    ];

    const projectCommands = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      section: 'Projects',
      label: p.title,
      sub: `${p.category} · ${p.tags.slice(0, 3).join(', ')}`,
      icon: ExternalLink,
      action: () => navigate('/projects'),
    }));

    const quickActions = [
      {
        id: 'act-email',
        section: 'Quick Actions',
        label: 'Copy Email Address',
        sub: PROFILE.email,
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          onNotify('Copied praveenveeramani3007@gmail.com to clipboard');
        },
      },
      {
        id: 'act-theme',
        section: 'Quick Actions',
        label: theme === 'dark' ? 'Switch to Studio Silver (Light)' : 'Switch to Titanium Dark',
        sub: 'Toggle Apple appearance mode',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => onToggleTheme(),
      },
      {
        id: 'act-github',
        section: 'Quick Actions',
        label: 'Open GitHub Profile',
        sub: 'github.com/praveenveeramani3007',
        icon: ExternalLink,
        action: () => window.open(PROFILE.socials.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        section: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        sub: 'Connect on LinkedIn',
        icon: ExternalLink,
        action: () => window.open(PROFILE.socials.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ];

    const all = [...navCommands, ...projectCommands, ...quickActions];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.sub.toLowerCase().includes(q) ||
        c.section.toLowerCase().includes(q)
    );
  }, [query, navigate, theme, onToggleTheme, onNotify]);

  const handleClose = useCallback(() => {
    setQuery('');
    setSelectedIdx(0);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((prev) => (commands.length ? (prev + 1) % commands.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((prev) => (commands.length ? (prev - 1 + commands.length) % commands.length : 0));
      } else if (e.key === 'Enter' && commands[selectedIdx]) {
        e.preventDefault();
        commands[selectedIdx].action();
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, commands, selectedIdx, handleClose]);

  if (!isOpen) return null;

  const grouped = commands.reduce((acc, item) => {
    if (!acc[item.section]) acc[item.section] = [];
    acc[item.section].push(item);
    return acc;
  }, {});

  let flatIndex = -1;

  return (
    <div className="spotlight-backdrop" onClick={handleClose}>
      <div className="spotlight-modal" onClick={(e) => e.stopPropagation()}>
        <div className="spotlight-input-row">
          <Search size={18} color="var(--accent-blue)" />
          <input
            autoFocus
            type="text"
            className="spotlight-input"
            placeholder="Search pages, projects, skills, or quick actions..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
          />
          <span className="kbd-chip">ESC</span>
        </div>

        <div className="spotlight-list">
          {commands.length === 0 ? (
            <div style={{ padding: '28px', textAlign: 'center', color: 'var(--text-tertiary)' }}>
              No matching commands for “{query}”
            </div>
          ) : (
            Object.entries(grouped).map(([section, items]) => (
              <div key={section}>
                <div className="spotlight-section-label">{section}</div>
                {items.map((item) => {
                  flatIndex += 1;
                  const idx = flatIndex;
                  const Icon = item.icon;
                  const isSelected = idx === selectedIdx;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      className={`spotlight-row ${isSelected ? 'selected' : ''}`}
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => {
                        item.action();
                        handleClose();
                      }}
                    >
                      <div className="spotlight-row-left">
                        <Icon size={17} />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{item.label}</div>
                          <div className="spotlight-row-sub">{item.sub}</div>
                        </div>
                      </div>
                      <ArrowRight size={15} style={{ opacity: isSelected ? 1 : 0.45 }} />
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="spotlight-footer">
          <span>Spotlight Navigation · Praveen V</span>
          <span>↑↓ Navigate · ↵ Select</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
