import { useEffect, useRef } from 'react';
import { agents } from '../data/siteContent.js';

export default function AgentsSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const updateTrack = () => {
      if (window.innerWidth <= 980 || !sectionRef.current || !trackRef.current) {
        if (trackRef.current) trackRef.current.style.transform = '';
        return;
      }

      const bounds = sectionRef.current.getBoundingClientRect();
      const duration = Math.max(bounds.height - window.innerHeight, 1);
      const progress = Math.min(
        1,
        Math.max(0, -bounds.top / duration),
      );
      const distance = Math.max(
        0,
        trackRef.current.scrollWidth - window.innerWidth + 80,
      );
      trackRef.current.style.transform = `translateX(${-progress * distance}px)`;
    };

    window.addEventListener('scroll', updateTrack, { passive: true });
    window.addEventListener('resize', updateTrack);
    updateTrack();

    return () => {
      window.removeEventListener('scroll', updateTrack);
      window.removeEventListener('resize', updateTrack);
    };
  }, []);

  return (
    <section className="hz" id="agents" aria-labelledby="ag-h" ref={sectionRef}>
      <div className="hzs">
        <div className="hd">
          <span className="eb">AI Agents</span>
          <h2 id="ag-h" className="big2">
            A team that never forgets a follow-up
          </h2>
        </div>
        <div className="track" ref={trackRef}>
          {agents.map((agent) => (
            <article className="ag" key={agent.title}>
              <div className="e" aria-hidden="true">
                {agent.icon}
              </div>
              <div>
                <h3>{agent.title}</h3>
                <p>{agent.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
