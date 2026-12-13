import { useEffect, useState } from 'react';
import { storySteps } from '../data/siteContent.js';

export default function DailyStorySection() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    let mobileTimer;
    let mobileStep = 0;

    const updateFromScroll = () => {
      if (window.innerWidth <= 980) return;

      const section = document.getElementById('day');
      if (!section) return;
      const bounds = section.getBoundingClientRect();
      const duration = Math.max(bounds.height - window.innerHeight, 1);
      const progress = Math.min(
        0.999,
        Math.max(0, -bounds.top / duration),
      );
      setActiveStep(Math.floor(progress * storySteps.length));
    };

    const updateMobilePlayback = () => {
      if (window.innerWidth <= 980 && !mobileTimer) {
        mobileTimer = window.setInterval(() => {
          mobileStep = (mobileStep + 1) % storySteps.length;
          setActiveStep(mobileStep);
        }, 3000);
      } else if (window.innerWidth > 980 && mobileTimer) {
        window.clearInterval(mobileTimer);
        mobileTimer = undefined;
      }
    };

    window.addEventListener('scroll', updateFromScroll, { passive: true });
    window.addEventListener('resize', updateMobilePlayback);
    updateMobilePlayback();
    updateFromScroll();

    return () => {
      window.removeEventListener('scroll', updateFromScroll);
      window.removeEventListener('resize', updateMobilePlayback);
      window.clearInterval(mobileTimer);
    };
  }, []);

  const currentStep = storySteps[activeStep];
  const recentLogs = storySteps
    .slice(Math.max(0, activeStep - 2), activeStep + 1)
    .reverse();

  return (
    <section className="story" id="day" aria-labelledby="day-h">
      <div className="wrap stk">
        <div>
          <span className="eb" id="day-h">
            A day with OWLytical
          </span>
          <div className="clock" aria-hidden="true">
            {currentStep.time}
          </div>
          <div className="stxt" aria-live="polite">
            {storySteps.map((step, index) => (
              <div
                className={`sx${activeStep === index ? ' on' : ''}`}
                key={step.time}
              >
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
          <div className="dots" aria-hidden="true">
            {storySteps.map((step, index) => (
              <i
                className={index <= activeStep ? 'on' : ''}
                key={step.time}
              />
            ))}
          </div>
        </div>
        <div className="board" aria-hidden="true">
          <h4>
            <span>Today · sample data</span>
            <span style={{ color: '#15803d' }}>● live</span>
          </h4>
          <div className="tiles">
            {[
              ['New leads', currentStep.stats[0]],
              ['Queries solved', currentStep.stats[1]],
              ['Cash collected', `₹${currentStep.stats[2]}`],
              ['Re-orders', currentStep.stats[3]],
            ].map(([label, value], index) => (
              <div
                className={`tile${activeStep < 4 && activeStep === index ? ' hot' : ''}`}
                key={label}
              >
                <small>{label}</small>
                <b>{value}</b>
              </div>
            ))}
          </div>
          <div className="log">
            {recentLogs.map((item) => (
              <div key={item.time}>
                {item.log[0]} {item.log[1]}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
