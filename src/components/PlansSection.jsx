import { plans } from '../data/siteContent.js';

export default function PlansSection() {
  return (
    <section
      className="sec wrap"
      id="plans"
      aria-labelledby="plan-h"
      style={{ paddingTop: 20 }}
    >
      <span className="eb rv">Plans</span>
      <h2 id="plan-h" className="rv">
        Choose how to start
      </h2>
      <p className="sub rv">
        Every project is quoted after a free consultation, so you only pay for
        what you need.
      </p>
      <div className="plans">
        {plans.map((plan) => (
          <div
            className={`pl rv${plan.featured ? ' pop' : ''}`}
            key={plan.name}
          >
            <h3>{plan.name}</h3>
            <div className="pr">{plan.price}</div>
            <p>{plan.description}</p>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a className={`btn${plan.featured ? '' : ' w'}`} href="#contact">
              {plan.action}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
