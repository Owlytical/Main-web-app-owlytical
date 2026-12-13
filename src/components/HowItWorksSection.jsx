import { useEffect, useState } from 'react';
import { processSteps } from '../data/siteContent.js';

export default function HowItWorksSection() {
  const [activeSteps, setActiveSteps] = useState(0);

  useEffect(() => {
    const section = document.getElementById('steps');
    if (!section) return undefined;

    const timers = [];
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setActiveSteps(processSteps.length);
          return;
        }

        processSteps.forEach((_, index) => {
          timers.push(
            window.setTimeout(
              () => setActiveSteps(index + 1),
              200 + index * 450,
            ),
          );
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      timers.forEach(window.clearTimeout);
    };
  }, []);

  const barWidth =
    activeSteps <= 1
      ? 0
      : ((activeSteps - 1) / (processSteps.length - 1)) * 92;

  return (
    <section
      className="sec wrap"
      id="how"
      aria-labelledby="how-h"
      style={{ paddingTop: 20 }}
    >
      <span className="eb rv">How it works</span>
      <h2 id="how-h" className="rv">
        Four simple steps to get started
      </h2>
      <ol className="steps" id="steps">
        <span
          className="bar"
          aria-hidden="true"
          style={{ width: `${barWidth}%` }}
        />
        {processSteps.map((step, index) => (
          <li className={index < activeSteps ? 'on' : ''} key={step.title}>
            <div className="n" aria-hidden="true">
              {index + 1}
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
