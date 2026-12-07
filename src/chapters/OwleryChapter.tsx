import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/portfolio';

export function OwleryChapter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleCompose = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmittedNote(null);

    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message before dispatching.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address so Marcelino can reply.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `${trimmedMessage}\n\nFrom: ${trimmedName}\nReply-to: ${trimmedEmail}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmittedNote(
      'Your email draft has been handed to your default mail client. You can also copy Marcelino\'s address directly on the left.'
    );
  };

  return (
    <section className="chapter-owlery" aria-labelledby="owlery-heading">
      <header className="chapter-header">
        <p className="eyebrow">Chapter V / Direct Dispatch</p>
        <h1 id="owlery-heading" className="chapter-title">
          The Owlery
        </h1>
        <p className="chapter-lede">
          Interested in talking about iOS engineering, SwiftUI rejuvenation, or creative product builds? Reach out directly.
        </p>
      </header>

      <div className="owlery-grid">
        <div className="owlery-direct">
          <h2 className="section-heading">Direct Channels</h2>
          <p className="owlery-note">
            Based in {PROFILE.location}. Open to thoughtful engineering conversations and iOS collaborations.
          </p>

          <div className="contact-block">
            <span className="contact-label">Email</span>
            <p className="contact-value">{PROFILE.email}</p>
            <div className="contact-actions">
              <button type="button" className="btn-primary" onClick={handleCopyEmail}>
                {copied ? 'Email copied' : 'Copy email'}
              </button>
              <a href={`mailto:${PROFILE.email}`} className="btn-secondary">
                Open mail app
              </a>
            </div>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>
          </div>

          <div className="contact-block">
            <span className="contact-label">LinkedIn</span>
            <p className="contact-value">linkedin.com/in/marcelino-budiman</p>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              Visit LinkedIn profile
            </a>
          </div>
        </div>

        <form className="owlery-form" onSubmit={handleCompose} noValidate>
          <h2 className="section-heading">Draft a Dispatch</h2>
          <p className="owlery-note">
            Validates your message and opens a pre-filled draft in your email client.
          </p>

          <div className="field-group">
            <label htmlFor="dispatch-name">Your name</label>
            <input
              id="dispatch-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              required
            />
          </div>

          <div className="field-group">
            <label htmlFor="dispatch-email">Your email</label>
            <input
              id="dispatch-email"
              type="email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="alex@company.com"
              required
            />
          </div>

          <div className="field-group">
            <label htmlFor="dispatch-message">Message</label>
            <textarea
              id="dispatch-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell Marcelino about the iOS product, team, or idea..."
              required
            />
          </div>

          {error && (
            <p className="form-feedback form-error" role="alert">
              {error}
            </p>
          )}

          {submittedNote && (
            <p className="form-feedback form-success" role="status">
              {submittedNote}
            </p>
          )}

          <button type="submit" className="btn-primary">
            Open email draft
          </button>
        </form>
      </div>
    </section>
  );
}
