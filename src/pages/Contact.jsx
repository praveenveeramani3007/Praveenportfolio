import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Phone,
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
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);
  const [lastPayload, setLastPayload] = useState(null);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const buildMailtoHref = (payload) => {
    if (!payload) return PROFILE.socials.email;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${payload.name}`);
    const body = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone || 'N/A'}\n\nMessage:\n${payload.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const form = e.target;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      message: String(fd.get('message') || '').trim(),
    };

    setLastPayload(payload);
    setStatus('sending');
    setFeedback('');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 35000);

    try {
      const submitBody = new FormData();
      submitBody.append('name', payload.name);
      submitBody.append('email', payload.email);
      submitBody.append('phone', payload.phone || 'Not provided');
      submitBody.append('message', payload.message);
      submitBody.append('_subject', `New Portfolio Message from ${payload.name}`);
      submitBody.append('_template', 'table');
      submitBody.append('_captcha', 'false');

      const response = await fetch(
        'https://formsubmit.co/ajax/praveenveeramani3007@gmail.com',
        {
          method: 'POST',
          body: submitBody,
          signal: controller.signal,
        }
      );

      clearTimeout(timeoutId);
      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus('success');
        setFeedback('Message delivered! Praveen will respond within a few hours.');
        form.reset();
      } else {
        const reason =
          typeof data.message === 'string' && data.message.trim()
            ? data.message
            : 'Email gateway rejected or requires domain activation.';
        throw new Error(reason);
      }
    } catch (error) {
      clearTimeout(timeoutId);
      const errText =
        error.name === 'AbortError'
          ? 'Request timed out after 35s (FormSubmit server did not respond in time).'
          : error.message || 'Could not reach the email relay.';
      setStatus('error');
      setFeedback(`${errText} Use the button below to send directly via your email app.`);
    }
  };

  return (
    <div className="page-shell">
      {(status === 'success' || status === 'error') && (
        <div className="apple-toast">
          {status === 'success' ? (
            <CheckCircle2 size={17} color="var(--accent-green)" />
          ) : (
            <AlertCircle size={17} color="var(--accent-red)" />
          )}
          <span>{status === 'success' ? 'Message sent!' : 'Delivery issue — see form notice'}</span>
        </div>
      )}

      <div className="section-header">
        <span className="eyebrow-pill">Get In Touch</span>
        <h1 className="section-title">Contact Me.</h1>
        <p className="section-subtitle">
          Hiring for Web or Software Developer roles, or looking to collaborate on a project? Send a
          direct message below.
        </p>
      </div>

      <div className="contact-bento">
        <SpatialCard3D className="contact-panel" maxTilt={3}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.4rem',
              fontWeight: 700,
              marginBottom: '8px',
            }}
          >
            Connect Directly
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', marginBottom: '18px' }}>
            Fastest response via email, phone, or LinkedIn. Open for full-time opportunities and
            project collaborations.
          </p>

          <div className="contact-channel-card">
            <div className="capability-icon-wrap">
              <Mail size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>
                EMAIL
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', wordBreak: 'break-all' }}>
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

          <a href="tel:+916374416934" className="contact-channel-card">
            <div className="capability-icon-wrap" style={{ color: 'var(--accent-cyan)' }}>
              <Phone size={18} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>
                PHONE
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{PROFILE.phone}</div>
            </div>
          </a>

          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-channel-card"
          >
            <div className="capability-icon-wrap" style={{ color: 'var(--accent-blue)' }}>
              <i className="fab fa-linkedin-in" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>
                LINKEDIN
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>praveenveeramani902770329</div>
            </div>
            <ExternalLink size={15} color="var(--text-tertiary)" />
          </a>

          <div className="contact-channel-card">
            <div className="capability-icon-wrap" style={{ color: 'var(--accent-green)' }}>
              <MapPin size={18} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>
                LOCATION
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{PROFILE.location}</div>
            </div>
          </div>
        </SpatialCard3D>

        <SpatialCard3D className="contact-panel" maxTilt={2}>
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
                placeholder="Enter your full name"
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
                placeholder="you@example.com"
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
                placeholder="Share role details, project requirements, or a quick hello..."
              />
            </div>

            {feedback && (
              <div className={`inline-alert ${status === 'success' ? 'success' : 'error'}`}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                  {status === 'success' ? (
                    <CheckCircle2 size={17} color="var(--accent-green)" />
                  ) : (
                    <AlertCircle size={17} color="var(--accent-red)" />
                  )}
                  <span>{feedback}</span>
                </div>
                {status === 'error' && (
                  <a
                    href={buildMailtoHref(lastPayload)}
                    className="project-link-btn primary"
                    style={{ width: 'fit-content' }}
                  >
                    <Mail size={14} /> Open in Email App
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              className="btn-apple-primary"
              style={{ width: '100%' }}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? (
                <>
                  <Loader2 size={17} style={{ animation: 'spin 1s linear infinite' }} />
                  <span>Sending...</span>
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
