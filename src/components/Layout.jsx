import React, { useState, useEffect, useCallback } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  Home,
  User,
  Cpu,
  FolderGit2,
  GraduationCap,
  FileText,
  Mail,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import SpatialCanvas from './SpatialCanvas';
import CommandPalette from './CommandPalette';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { path: '/', label: 'Overview', icon: Home },
  { path: '/about', label: 'About', icon: User },
  { path: '/skills', label: 'Skills', icon: Cpu },
  { path: '/projects', label: 'Projects', icon: FolderGit2 },
  { path: '/education', label: 'Education', icon: GraduationCap },
  { path: '/resume', label: 'Resume', icon: FileText },
  { path: '/contact', label: 'Contact', icon: Mail },
];

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false);
  const [backendStatus, setBackendStatus] = useState('Checking API...');
  const [toast, setToast] = useState('');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('apple_portfolio_theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('apple_portfolio_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  }, []);

  // Backend API Health Check (preserved)
  useEffect(() => {
    fetch('http://localhost:5000/api/test')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(() => setBackendStatus('API Online'))
      .catch(() => setBackendStatus('Static Edge Mode'));
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Global Cmd+K / Ctrl+K Spotlight shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSpotlightOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      {/* Real-time Three.js Spatial Background */}
      <SpatialCanvas theme={theme} isHome={isHome} />
      <div className="spatial-vignette" aria-hidden="true" />

      <div className="app-shell">
        {/* Top Apple Menu Bar Pill */}
        <header className="apple-topbar-wrap">
          <nav className={`apple-topbar ${isScrolled ? 'scrolled' : ''}`} aria-label="Primary">
            <Link to="/" className="apple-brand">
              <span className="brand-orb">
                <Sparkles size={15} />
              </span>
              <span>{PROFILE.name}</span>
            </Link>

            <div className="apple-nav-links">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`apple-nav-link ${isActive(item.path) ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="topbar-actions">
              <button
                type="button"
                className="spotlight-trigger"
                onClick={() => setIsSpotlightOpen(true)}
                aria-label="Open Spotlight Command Palette"
              >
                <Search size={14} />
                <span className="spotlight-label">Spotlight</span>
                <span className="kbd-chip">⌘K</span>
              </button>

              <button
                type="button"
                className="icon-pill-btn"
                onClick={toggleTheme}
                aria-label="Toggle Apple Theme"
                title={theme === 'dark' ? 'Switch to Studio Silver' : 'Switch to Titanium Dark'}
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              <Link to="/contact" className="apple-cta-pill">
                <span>Hire Me</span>
                <ArrowUpRight size={15} />
              </Link>

              <button
                type="button"
                className="icon-pill-btn mobile-menu-btn"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-label="Toggle Menu"
              >
                {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </header>

        {/* Mobile Glass Sheet */}
        {isMenuOpen && (
          <div className="mobile-glass-drawer">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`mobile-drawer-link ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Icon size={17} />
                    {item.label}
                  </span>
                  <ArrowUpRight size={15} opacity={0.6} />
                </Link>
              );
            })}
          </div>
        )}

        {/* Active Page */}
        <main style={{ flex: 1 }}>
          <Outlet />
        </main>

        {/* Minimal Enterprise Apple Footer */}
        <footer className="apple-footer">
          <div className="apple-footer-inner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                © {new Date().getFullYear()} {PROFILE.name}
              </span>
              <span>·</span>
              <span>Full Stack & AI Systems Portfolio</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <div className="status-island">
                <span
                  className="live-dot"
                  style={{
                    background: backendStatus === 'API Online' ? 'var(--accent-green)' : 'var(--accent-cyan)',
                  }}
                />
                <span>{backendStatus}</span>
              </div>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-nav-link"
              >
                GitHub
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-nav-link"
              >
                LinkedIn
              </a>
              <a href={PROFILE.socials.email} className="apple-nav-link">
                Email
              </a>
            </div>
          </div>
        </footer>

        {/* Floating macOS Dock */}
        <div className="macos-dock-wrap">
          <nav className="macos-dock" aria-label="Quick Dock">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`dock-item ${active ? 'active' : ''}`}
                  aria-label={item.label}
                >
                  <span className="dock-tooltip">{item.label}</span>
                  <Icon size={18} />
                </Link>
              );
            })}
            <span className="dock-divider" />
            <button
              type="button"
              className="dock-item"
              onClick={() => setIsSpotlightOpen(true)}
              aria-label="Spotlight"
            >
              <span className="dock-tooltip">Spotlight (⌘K)</span>
              <Search size={18} />
            </button>
          </nav>
        </div>

        {/* Spotlight Command Palette */}
        <CommandPalette
          isOpen={isSpotlightOpen}
          onClose={() => setIsSpotlightOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNotify={showToast}
        />

        {/* Global Apple Toast */}
        {toast && (
          <div className="apple-toast">
            <CheckCircle2 size={18} color="var(--accent-green)" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    </>
  );
};

export default Layout;
