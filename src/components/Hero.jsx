import { useEffect, useState } from 'react';
import { chatMessages } from '../data/siteContent.js';

function AgentChat() {
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    let messageIndex = 0;
    let timer;

    const showNextMessage = () => {
      if (messageIndex === chatMessages.length) {
        messageIndex = 0;
        setMessages([]);
      }

      const message = chatMessages[messageIndex];
      messageIndex += 1;

      if (message.speaker === 'agent' && !reducedMotion) {
        setTyping(true);
        timer = window.setTimeout(() => {
          setTyping(false);
          setMessages((current) => [...current.slice(-5), message]);
          timer = window.setTimeout(showNextMessage, 1800);
        }, 1100);
        return;
      }

      setTyping(false);
      setMessages((current) => [...current.slice(-5), message]);
      timer = window.setTimeout(
        showNextMessage,
        message.speaker === 'agent' ? 1800 : 900,
      );
    };

    timer = window.setTimeout(showNextMessage, 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className="phone rv"
      role="img"
      aria-label="Phone showing an OWLytical AI agent replying to a customer enquiry on chat. Sample conversation."
    >
      <div className="scr">
        <div className="ph-top">
          <i>
            <img
              src="/assets/img/owlytical-logo.png"
              alt=""
              width="240"
              height="240"
            />
          </i>
          <div>
            <b>OWLytical Lead Agent</b>
            <small>● online</small>
          </div>
        </div>
        <div className="msgs" aria-hidden="true">
          {messages.map((message, index) => (
            <div className={`bub ${message.speaker === 'agent' ? 'a' : 'u'}`} key={`${index}-${message.text}`}>
              {message.speaker === 'agent' && <b>AI AGENT</b>}
              {message.text}
            </div>
          ))}
          {typing && (
            <div className="typing">
              <i />
              <i />
              <i />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <>
      <section className="wrap hero" aria-labelledby="hero-h">
        <div className="sun" aria-hidden="true" />
        <div className="ring" aria-hidden="true" />
        <div>
          <span className="kick">CRM · Custom ERP · AI Agents</span>
          <h1 id="hero-h">
            <span className="ln">
              <span>Simple software</span>
            </span>
            <span className="ln">
              <span>that fits the way</span>
            </span>
            <span className="ln">
              <span>
                <em>you work.</em>
              </span>
            </span>
          </h1>
          <p className="rv">
            CRM and custom ERP with built-in AI helpers. They follow up on leads,
            remind customers to pay and watch your stock, so your team can focus
            on growth.
          </p>
          <div className="cta rv">
            <a className="btn" href="#contact">
              Book a free demo →
            </a>
            <a className="btn w" href="#video">
              ▶ Watch the video
            </a>
          </div>
        </div>
        <AgentChat />
      </section>
    </>
  );
}
