import { useEffect, useState } from 'react';

const spreadsheetCells = [
  'Name',
  'Phone',
  'Amt',
  'Due?',
  'Stock',
  'Note',
  'Sharma',
  '98xx..',
  '12000',
  '??',
  '#REF!',
  'call back',
  'Mehta',
  '—',
  '8,500',
  'Yes',
  '45',
  'urgent!!',
  'Rao',
  '97xx..',
  '#VALUE',
  'no',
  '12',
  'who?',
  'Patil',
  '99xx..',
  '31,000',
  '?',
  '0',
  'FINAL_v3',
];

const chartHeights = [40, 65, 50, 80, 72, 95];

export default function ComparisonSection() {
  const [progress, setProgress] = useState(50);

  useEffect(() => {
    const section = document.getElementById('ba');
    if (!section) return undefined;

    let animation;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          return;
        }

        let elapsed = 0;
        animation = window.setInterval(() => {
          elapsed += 0.02;
          setProgress(50 + 30 * Math.sin(elapsed * Math.PI * 2));
          if (elapsed >= 1) {
            window.clearInterval(animation);
            setProgress(50);
          }
        }, 20);
      },
      { threshold: 0.5 },
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      window.clearInterval(animation);
    };
  }, []);

  return (
    <section className="sec wrap" id="screen" aria-labelledby="scr-h">
      <span className="eb rv">One screen</span>
      <h2 id="scr-h" className="rv">
        See your whole business on one screen
      </h2>
      <p className="sub rv">
        Drag the handle. Left is how most teams work today. Right is OWLytical.
      </p>
      <div className="ba rv" id="ba">
        <div className="before" aria-hidden="true">
          <span className="lab l">BEFORE</span>
          <div className="xl">
            {spreadsheetCells.map((cell, index) => (
              <span key={`${index}-${cell}`}>{cell}</span>
            ))}
          </div>
          <div className="note" style={{ left: 60, bottom: 70 }}>
            Call Mehta re payment!!
          </div>
          <div
            className="note"
            style={{ left: 280, bottom: 120, transform: 'rotate(5deg)' }}
          >
            Cement low?? check
          </div>
        </div>
        <div
          className="after"
          id="after"
          aria-hidden="true"
          style={{ clipPath: `inset(0 0 0 ${progress}%)` }}
        >
          <span className="lab r">WITH OWLYTICAL</span>
          <div className="g">
            <div className="c">
              <small>Leads</small>
              <b>128</b>
            </div>
            <div className="c">
              <small>Collected</small>
              <b>₹4.2L</b>
            </div>
            <div className="c">
              <small>Low stock</small>
              <b>2</b>
            </div>
            <div className="c w">
              {chartHeights.map((height, index) => (
                <i key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
            <div className="c">
              <small>Tasks done by AI</small>
              <b>57</b>
            </div>
          </div>
        </div>
        <div
          className="handle"
          id="handle"
          aria-hidden="true"
          style={{ left: `${progress}%` }}
        />
        <input
          type="range"
          id="baRange"
          min="3"
          max="97"
          value={progress}
          onChange={(event) => setProgress(Number(event.target.value))}
          aria-label="Compare before and after"
        />
      </div>
      <p className="smallnote">Figures shown are sample data.</p>
    </section>
  );
}
