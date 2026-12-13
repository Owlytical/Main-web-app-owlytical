export default function Footer() {
  return (
    <footer className="end">
      <div className="wrap">
        <h2 className="rv">
          Ready to see your whole business <em>clearly?</em>
        </h2>
        <p className="rv">One free consultation. No obligation.</p>
        <a className="btn rv" href="#contact">
          Book a free demo →
        </a>
        <div className="fcols">
          <div>
            <a className="brand" href="#main">
              <img
                src="/assets/img/owlytical-logo-white.png"
                alt=""
                width="240"
                height="240"
                style={{ height: 40, width: 'auto' }}
              />
              <span>
                OWL<b>ytical</b>
              </span>
            </a>
            <p>
              Smart CRM, customized ERP and AI agents for growing businesses.
            </p>
          </div>
          <div>
            <h3>Products</h3>
            <ul>
              <li>
                <a href="#products">Smart CRM</a>
              </li>
              <li>
                <a href="#products">Custom ERP</a>
              </li>
              <li>
                <a href="#agents">AI Agents</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li>
                <a href="#how">How it works</a>
              </li>
              <li>
                <a href="#video">Video</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Get in touch</h3>
            <ul>
              <li>
                <a href="#contact">Book a demo</a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/owlytical/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                  <span className="sr"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/owlytical.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                  <span className="sr"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href="mailto:Namaste@owlytical.in">Namaste@owlytical.in</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>
            © <span id="yr">{new Date().getFullYear()}</span> OWLytical. All
            rights reserved.
          </span>
          <span>Made in India</span>
        </div>
      </div>
    </footer>
  );
}
