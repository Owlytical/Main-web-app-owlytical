const products = [
  {
    title: 'Smart CRM',
    description: 'Every lead, deal and customer chat in one place. Nothing slips.',
    features: [
      'Visual sales pipeline',
      'Leads from website, WhatsApp and calls',
      'Automatic follow-up reminders',
      'Quotes and customer history',
    ],
    link: 'Talk to us about CRM →',
    icon: (
      <>
        <circle cx="9" cy="8" r="4" />
        <path d="M2 21c0-4 3-6 7-6s7 2 7 6" />
        <path d="M17 4a4 4 0 0 1 0 8M22 21c0-3-2-5-4-5.6" />
      </>
    ),
  },
  {
    title: 'Custom ERP',
    description: 'Built around how your business really runs.',
    features: [
      'GST-ready billing and payments',
      'Inventory, purchase and godowns',
      'HR, attendance and payroll',
      'Role-based access and audit trail',
    ],
    link: 'Plan your ERP →',
    featured: true,
    icon: (
      <>
        <path d="M3 7l9-4 9 4-9 4z" />
        <path d="M3 12l9 4 9-4M3 17l9 4 9-4" />
      </>
    ),
  },
  {
    title: 'AI Agents',
    description: 'Digital helpers that do routine work, with you in control.',
    features: [
      'Draft replies and follow-ups',
      'Flag late payments and low stock',
      'Answer "how are we doing?" in plain words',
      'Every action logged',
    ],
    link: 'Meet the agents →',
    href: '#agents',
    icon: (
      <>
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
        <circle cx="12" cy="12" r="3.5" />
      </>
    ),
  },
];

export default function ProductsSection() {
  return (
    <section
      className="sec wrap"
      id="products"
      aria-labelledby="prod-h"
      style={{ paddingTop: 20 }}
    >
      <span className="eb rv">Products</span>
      <h2 id="prod-h" className="rv">
        Everything your business needs, in one place
      </h2>
      <p className="sub rv">
        Start with the piece you need most today and add the rest as you grow.
        Everything shares one set of data.
      </p>
      <div className="prods">
        {products.map((product) => (
          <article
            className={`pc rv${product.featured ? ' feat' : ''}`}
            key={product.title}
          >
            {product.featured && <span className="tg">Made for you</span>}
            <div className="ic" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0A1A3B"
                strokeWidth="2.2"
              >
                {product.icon}
              </svg>
            </div>
            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <ul>
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a className="more" href={product.href || '#contact'}>
              {product.link}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
