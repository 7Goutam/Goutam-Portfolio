import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio.js';
import { Reveal } from './Reveal.jsx';

export function ContactSection({ onCopy }) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);

  function handleCopyEmail() {
    onCopy(PROFILE.email, 'Email address copied');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 1800);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setError('Please enter your name and a short message.');
      return;
    }

    setError('');
    const subject = encodeURIComponent(`Portfolio enquiry from ${trimmedName}`);
    const bodyLines = [
      trimmedMessage,
      '',
      `— ${trimmedName}`,
      senderEmail.trim() ? `Reply-to: ${senderEmail.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(
      bodyLines
    )}`;
  }

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <Reveal>
          <div className="contact-panel">
            <div>
              <p className="section-kicker">Get in touch</p>
              <h2>Let&rsquo;s build something people love</h2>
              <p className="contact-lead">{PROFILE.educationLine}</p>

              <div className="contact-links-grid">
                <div className="contact-direct-row">
                  <a
                    className="contact-btn contact-btn-primary"
                    href={`mailto:${PROFILE.email}`}
                  >
                    <Mail size={16} />
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    className="contact-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {emailCopied ? <Check size={16} /> : <Copy size={16} />}
                    {emailCopied ? 'Copied' : 'Copy email'}
                  </button>
                </div>

                <div className="contact-direct-row">
                  <a className="contact-btn" href={PROFILE.phoneHref}>
                    <Phone size={16} />
                    {PROFILE.phoneDisplay}
                  </a>
                  <a
                    className="contact-btn"
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Linkedin size={16} />
                    LinkedIn
                  </a>
                  <a
                    className="contact-btn"
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <h3>Quick note</h3>

              <div className="form-group">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  className="field"
                  type="text"
                  placeholder="Alex Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Your email (optional)</label>
                <input
                  id="contact-email"
                  className="field"
                  type="email"
                  placeholder="alex@company.com"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  className="field"
                  placeholder="Hi Goutam, I’d love to chat about a frontend / UI/UX role..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {error && (
                <div className="form-error" role="alert">
                  {error}
                </div>
              )}

              <button type="submit" className="btn btn-primary">
                <Send size={15} />
                Open in email app
              </button>
              <p className="form-note">
                Opens your default mail app with this message pre-filled — no third-party form
                tracking.
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
