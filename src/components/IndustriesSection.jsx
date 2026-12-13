import { industries } from '../data/siteContent.js';

export default function IndustriesSection() {
  return (
    <section
      className="sec wrap"
      id="industries"
      aria-labelledby="ind-h"
      style={{ paddingTop: 20 }}
    >
      <span className="eb rv">Industries</span>
      <h2 id="ind-h" className="rv">
        Who we help
      </h2>
      <p className="sub rv">
        If your business runs on spreadsheets and phone calls today, we can
        help.
      </p>
      <ul className="inds rv">
        {industries.map((industry) => (
          <li key={industry}>{industry}</li>
        ))}
      </ul>
    </section>
  );
}
