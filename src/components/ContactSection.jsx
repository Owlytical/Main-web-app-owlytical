import { useState } from 'react';

const initialFormErrors = { name: false, email: false };

export default function ContactSection() {
  const [errors, setErrors] = useState(initialFormErrors);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const nextErrors = {
      name: !name,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
    };

    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.email) {
      setMessage({
        type: 'err',
        text: 'Please enter your name and a valid email address.',
      });
      form.elements[nextErrors.name ? 'name' : 'email'].focus();
      return;
    }

    const interest = String(formData.get('interest') || '');
    const body = [
      `Name: ${name}`,
      `Company: ${formData.get('company') || ''}`,
      `Email: ${email}`,
      `Phone: ${formData.get('phone') || ''}`,
      `Interested in: ${interest}`,
      '',
      String(formData.get('message') || ''),
    ].join('\n');

    window.location.href = `mailto:Namaste@owlytical.in?subject=${encodeURIComponent(
      `Demo request: ${interest}`,
    )}&body=${encodeURIComponent(body)}`;
    setMessage({
      type: 'ok',
      text: 'Thanks! Your email app should open with your request ready to send. If it does not, write to Namaste@owlytical.in.',
    });
  };

  const clearError = (field) => {
    setErrors((current) => ({ ...current, [field]: false }));
    setMessage((current) => (current.type === 'err' ? { type: '', text: '' } : current));
  };

  return (
    <section id="contact" aria-labelledby="ct-h">
      <div className="contact">
        <div className="info rv">
          <span className="eb" style={{ color: 'var(--am)' }}>
            Contact
          </span>
          <h2
            id="ct-h"
            className="big2"
            style={{ fontSize: 'clamp(34px,4.4vw,56px)' }}
          >
            Book your free demo
          </h2>
          <p className="sub">
            Tell us a little about your business and we will get back to you
            within one working day.
          </p>
          <ul>
            <li>
              <span className="i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </span>
              <span>
                Instagram
                <br />
                <a
                  href="https://www.instagram.com/owlytical.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @owlytical.in
                  <span className="sr"> (opens in a new tab)</span>
                </a>
              </span>
            </li>
            <li>
              <span className="i" aria-hidden="true">
                in
              </span>
              <span>
                LinkedIn
                <br />
                <a
                  href="https://www.linkedin.com/company/owlytical/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/company/owlytical
                  <span className="sr"> (opens in a new tab)</span>
                </a>
              </span>
            </li>
            <li>
              <span className="i" aria-hidden="true">
                ✉️
              </span>
              <span>
                Email
                <br />
                <a href="mailto:Namaste@owlytical.in">Namaste@owlytical.in</a>
              </span>
            </li>
          </ul>
        </div>
        <form
          className="cf rv"
          id="contactForm"
          noValidate
          aria-describedby="formNote"
          onSubmit={handleSubmit}
        >
          <div>
            <label htmlFor="f-name">
              Full name <span className="req" aria-hidden="true">*</span>
            </label>
            <input
              id="f-name"
              name="name"
              autoComplete="name"
              required
              aria-invalid={errors.name}
              onChange={() => clearError('name')}
            />
          </div>
          <div>
            <label htmlFor="f-company">Company</label>
            <input
              id="f-company"
              name="company"
              autoComplete="organization"
            />
          </div>
          <div>
            <label htmlFor="f-email">
              Work email <span className="req" aria-hidden="true">*</span>
            </label>
            <input
              id="f-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={errors.email}
              onChange={() => clearError('email')}
            />
          </div>
          <div>
            <label htmlFor="f-phone">Phone</label>
            <input
              id="f-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
            />
          </div>
          <div className="full">
            <label htmlFor="f-int">I'm interested in</label>
            <select id="f-int" name="interest">
              <option>Smart CRM</option>
              <option>Customized ERP</option>
              <option>AI Agents</option>
              <option>Not sure yet</option>
            </select>
          </div>
          <div className="full">
            <label htmlFor="f-msg">How can we help?</label>
            <textarea
              id="f-msg"
              name="message"
              placeholder="A sentence or two about your business and what you want to improve"
            />
          </div>
          <div
            className={`form-msg${message.type ? ` ${message.type}` : ''}`}
            id="formMsg"
            role="status"
            aria-live="polite"
          >
            {message.text}
          </div>
          <div
            className="full"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 14,
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <p id="formNote" className="note" style={{ margin: 0 }}>
              Fields marked * are required. We only use your details to reply to
              you.
            </p>
            <button className="btn o" type="submit">
              Request my demo
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
