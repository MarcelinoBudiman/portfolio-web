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
      setError('Please fill in your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`Hello Marcelino from ${trimmedName}`);
    const body = encodeURIComponent(
      `${trimmedMessage}\n\nFrom: ${trimmedName}\nReply-to: ${trimmedEmail}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmittedNote('Opening your mail app with a pre-filled draft.');
  };

  return (
    <section className="chapter-owlery" aria-labelledby="owlery-heading">
      <header className="chapter-header editorial-header">
        <div className="eyebrow-row">
          <span className="band-dash" aria-hidden="true" />
          <p className="eyebrow">Chapter V &middot; Contact</p>
          <span className="band-dash" aria-hidden="true" />
        </div>
        <h1 id="owlery-heading" className="chapter-title">
          The Owlery
        </h1>
        <p className="chapter-lede">
          Pick whichever channel feels easiest. Based in {PROFILE.location}.
        </p>
      </header>

      <div className="channel-cards" aria-label="Direct contact channels">
        <a
          href={PROFILE.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="channel-card channel-featured"
        >
          <span className="channel-kind">Fastest reply</span>
          <strong>WhatsApp</strong>
          <span className="channel-detail">{PROFILE.phoneDisplay}</span>
        </a>

        <a href={`mailto:${PROFILE.email}`} className="channel-card">
          <span className="channel-kind">Direct inbox</span>
          <strong>Email</strong>
          <span className="channel-detail">{PROFILE.email}</span>
        </a>

        <a href={PROFILE.phoneHref} className="channel-card">
          <span className="channel-kind">Voice call</span>
          <strong>Phone</strong>
          <span className="channel-detail">{PROFILE.phoneDisplay}</span>
        </a>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="channel-card"
        >
          <span className="channel-kind">Career & roles</span>
          <strong>LinkedIn</strong>
          <span className="channel-detail">/in/marcelino-budiman</span>
        </a>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="channel-card"
        >
          <span className="channel-kind">Code & repos</span>
          <strong>GitHub</strong>
          <span className="channel-detail">@MarcelinoBudiman</span>
        </a>
      </div>

      <div className="owlery-lower">
        <div className="copy-strip">
          <div>
            <p className="copy-title">Prefer to copy my email?</p>
            <p className="copy-value">{PROFILE.email}</p>
          </div>
          <button type="button" className="btn-secondary" onClick={handleCopyEmail}>
            {copied ? 'Copied!' : 'Copy email'}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? 'Email copied to clipboard.' : ''}
          </span>
        </div>

        <form className="owlery-form" onSubmit={handleCompose} noValidate>
          <h2 className="section-heading">Or draft a quick note</h2>

          <div className="form-row">
            <div className="field-group">
              <label htmlFor="dispatch-name">Your name</label>
              <input
                id="dispatch-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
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
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="dispatch-message">Message</label>
            <textarea
              id="dispatch-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What are we building together?"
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
