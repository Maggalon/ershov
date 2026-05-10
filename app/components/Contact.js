"use client";

import { useReveal } from "../hooks/useReveal";

/* Inline SVG icons — keeps bundle dependency-free */
function EmailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 4L12 13L2 4" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Contact() {
  const headlineRef = useReveal();
  const ctaRef = useReveal();

  return (
    <section className="contact" aria-label="Контакт">
      <div className="container">
        <h2
          ref={headlineRef}
          className="contact__headline reveal"
          id="contact-headline"
        >
          Есть проект? Давайте сделаем громко.
        </h2>

        <a
          ref={ctaRef}
          className="contact__cta reveal reveal--delay-1"
          href="mailto:hello@stasershov.com"
          id="contact-cta"
          role="button"
        >
          Написать →
        </a>

        <nav className="contact__socials" aria-label="Социальные сети">
          <a
            className="contact__social-link"
            href="mailto:hello@stasershov.com"
            id="social-email"
          >
            <EmailIcon />
            <span>email</span>
          </a>
          <span className="contact__separator" aria-hidden="true">
            ·
          </span>
          <a
            className="contact__social-link"
            href="https://t.me/stasershov"
            target="_blank"
            rel="noopener noreferrer"
            id="social-telegram"
          >
            <TelegramIcon />
            <span>telegram</span>
          </a>
          <span className="contact__separator" aria-hidden="true">
            ·
          </span>
          <a
            className="contact__social-link"
            href="https://instagram.com/stasershov"
            target="_blank"
            rel="noopener noreferrer"
            id="social-instagram"
          >
            <InstagramIcon />
            <span>instagram</span>
          </a>
        </nav>
      </div>
    </section>
  );
}
