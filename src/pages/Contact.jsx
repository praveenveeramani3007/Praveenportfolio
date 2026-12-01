import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Send,
  Copy,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import SpatialCard3D from '../components/SpatialCard3D';
import { PROFILE } from '../data/portfolioData';

const Contact = () => {
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const form = e.target;
    const formData = new FormData(form);
    formData.append('_subject', 'New Submission from Portfolio!');
    formData.append('_captcha', 'false');

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/praveenveeramani3007@gmail.com',
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success === 'true' || response.ok) {
        setStatus('success');
        setMessage('Message delivered! Praveen will respond within a few hours.');
        form.reset();
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus('error');
      setMessage('Something went wrong. Please email directly or try again.');
    }

    setTimeout(() => {
      setStatus('idle');
      setMessage('');
    }, 5000);
  };

  return (
    <div className="page-shell">
      {(status === 'success' || status === 'error') && (
        <div className="apple-toast">
          {status === 'success' ? (
            <CheckCircle2 size={18} color="var(--accent-green)" />
          ) : (
            <AlertCircle size={18} color="var(--accent-red)" />
          )}
          <span>{message}</span>
        </div>
      )}

      <div className="section-header">
        <span className="eyebrow-pill">Direct Inquiry</span>
        <h1 className="section-title">Let’s Build Together.</h1>
        <p className="section-subtitle">
          Hiring for Software Engineering / Full Stack roles, or looking to collaborate on a high-craft
          product? Send a message below.
        </p>
      </div>

      <div className="contact-bento">
        <SpatialCard3D className="contact-panel" maxTilt={4}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.45rem',
              fontWeight: 700,
              marginBottom: '8px',
            }}
          >
            Connect Directly
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: '20px' }}>
            Fastest response via email or LinkedIn. Available for full-time opportunities and
            client consulting.
          </p>

          <div className="contact-channel-card">
            <div className="capability-icon-wrap">
              <Mail size={19} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>
                EMAIL
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem', wordBreak: 'break-all' }}>
                {PROFILE.email}
              </div>
            </div>
            <button
              type="button"
              className="icon-pill-btn"
              onClick={handleCopyEmail}
              title="Copy email"
              aria-label="Copy email address"
            >
              {copied ? <CheckCircle2 size={15} color="var(--accent-green)" /> : <Copy size={15} />}
            </button>
          </div>

          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-channel-card"
          >
            <div className="capability-icon-wrap" style={{ color: 'var(--accent-cyan)' }}>
              <i className="fab fa-linkedin-in" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>
                LINKEDIN
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>praveenveeramani902770329</div>
            </div>
            <ExternalLink size={16} color="var(--text-tertiary)" />
          </a>

          <div className="contact-channel-card">
            <div className="capability-icon-wrap" style={{ color: 'var(--accent-green)' }}>
              <MapPin size={19} />
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>
                LOCATION
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{PROFILE.location}</div>
            </div>
          </div>
        </SpatialCard3D>

        <SpatialCard3D className="contact-panel" maxTilt={3}>
          <form id="contactForm" onSubmit={handleSubmit}>
            <div className="apple-input-group">
              <label htmlFor="name" className="apple-input-label">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="apple-input"
                required
                placeholder="John Appleseed"
              />
            </div>

            <div className="apple-input-group">
              <label htmlFor="email" className="apple-input-label">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="apple-input"
                required
                placeholder="name@company.com"
              />
            </div>

            <div className="apple-input-group">
              <label htmlFor="phone" className="apple-input-label">
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="apple-input"
                placeholder="+91 ..."
              />
            </div>

            <div className="apple-input-group">
              <label htmlFor="message" className="apple-input-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                className="apple-input"
                required
                placeholder="Tell me about the role, architecture challenge, or project scope..."
              />
            </div>

            <button
              type="submit"
              className="btn-apple-primary"
              style={{ width: '100%' }}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? (
                <>
                  <Loader2 size={17} style={{ animation: 'spin 1s linear infinite' }} />
                  <span>Dispatching...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={16} />
                </>
              )}
            </button>
          </form>
        </SpatialCard3D>
      </div>
    </div>
  );
};

export default Contact;
