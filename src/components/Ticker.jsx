import { tickerItems } from '../data/siteContent.js';

export default function Ticker() {
  const items = [...tickerItems, ...tickerItems];

  return (
    <div className="tick" aria-hidden="true">
      <div className="t">
        {items.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
