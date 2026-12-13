import { faqs } from '../data/siteContent.js';

export default function FAQSection() {
  return (
    <section
      className="sec wrap"
      id="faq"
      aria-labelledby="faq-h"
      style={{ paddingTop: 20 }}
    >
      <span className="eb rv">FAQ</span>
      <h2 id="faq-h" className="rv">
        Common questions
      </h2>
      <div className="faq rv">
        {faqs.map((faq, index) => (
          <details open={index === 0} key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
