export const tickerItems = [
  'Leads',
  'Billing',
  'Stock',
  'Payroll',
  'Reports',
  'Follow-ups',
  'WhatsApp',
  'GST',
];

export const chatMessages = [
  { speaker: 'customer', text: 'Hi, I need 200 steel rods. Best rate?' },
  {
    speaker: 'agent',
    text: "Namaste! Sure. Here is today's price list 📄. 12mm rods are ₹62/kg.",
  },
  { speaker: 'customer', text: 'Can you deliver to Pune by Friday?' },
  {
    speaker: 'agent',
    text: 'Yes, Friday delivery is possible. Shall I send a quote to your email?',
  },
  { speaker: 'customer', text: 'Yes please 👍' },
  {
    speaker: 'agent',
    text: 'Done ✅ Quote sent. Our sales team will call you Monday at 10 AM.',
  },
];

export const storySteps = [
  {
    time: '9:00 AM',
    title: 'Leads are already sorted',
    description:
      'Overnight enquiries from your website and WhatsApp are saved, tagged and given to the right person.',
    stats: [14, 0, '0', 0],
    log: ['🎯', '14 overnight leads sorted'],
  },
  {
    time: '11:30 AM',
    title: 'Customers get their answers',
    description:
      'The Support Agent replies to common questions in seconds, and passes tricky ones to your team.',
    stats: [23, 18, '0', 0],
    log: ['💬', '18 customer queries answered'],
  },
  {
    time: '2:00 PM',
    title: 'Money comes in on time',
    description:
      'The Finance Agent sends polite payment reminders with a UPI link. Paid invoices close by themselves.',
    stats: [31, 26, '1.8L', 1],
    log: ['💸', '₹1.8L collected via reminders'],
  },
  {
    time: '4:30 PM',
    title: 'Stock never runs out',
    description:
      'The Inventory Agent spots low stock and drafts the order. You just tap approve.',
    stats: [38, 34, '3.1L', 3],
    log: ['📦', '3 re-orders drafted for approval'],
  },
  {
    time: '7:00 PM',
    title: 'You see the whole day',
    description:
      'One clear report lands in your inbox. Sales, cash, stock and team, all on one screen.',
    stats: [42, 39, '4.2L', 3],
    log: ['📊', 'Daily report sent to owner'],
  },
];

export const agents = [
  {
    icon: '🎯',
    title: 'Lead Agent',
    description: 'Scores new enquiries, assigns them and drafts the first reply.',
  },
  {
    icon: '💬',
    title: 'Support Agent',
    description:
      'Answers common customer questions and routes the rest to your team.',
  },
  {
    icon: '💰',
    title: 'Finance Agent',
    description:
      'Sends polite payment reminders and matches receipts to invoices.',
  },
  {
    icon: '📦',
    title: 'Inventory Agent',
    description:
      'Watches stock and prepares purchase orders before you run out.',
  },
  {
    icon: '🧑‍💼',
    title: 'HR Agent',
    description: 'Handles leave requests, attendance queries and onboarding.',
  },
  {
    icon: '📊',
    title: 'Analytics Agent',
    description: 'Turns your data into a daily summary in plain words.',
  },
];

export const processSteps = [
  {
    title: 'Discover',
    description: 'A free chat to understand your team, process and pain points.',
  },
  {
    title: 'Design',
    description:
      'We suggest the modules, screens and agents that fit, with a clear quote.',
  },
  {
    title: 'Build & migrate',
    description: 'We set up the system and bring over your existing data.',
  },
  {
    title: 'Train & support',
    description: 'Hands-on training for your team and support after launch.',
  },
];

export const industries = [
  '🏭 Manufacturing',
  '🛒 Retail & distribution',
  '🏥 Healthcare & clinics',
  '🎓 Education',
  '🏗️ Real estate',
  '🤝 NGOs & welfare',
  '🧰 Services & agencies',
  '🚚 Logistics',
];

export const plans = [
  {
    name: 'Starter',
    price: 'Get a quote',
    description: 'For small teams moving off spreadsheets.',
    features: ['Smart CRM', 'Up to one AI agent', 'Email support'],
    action: 'Ask for pricing',
  },
  {
    name: 'Growth',
    price: 'Get a quote',
    description: 'For businesses ready to connect sales and operations.',
    features: [
      'CRM + core ERP modules',
      'Multiple AI agents',
      'Data migration and training',
    ],
    action: 'Book a free demo',
    featured: true,
  },
  {
    name: 'Custom',
    price: "Let's talk",
    description: 'For complex processes and multi-branch teams.',
    features: [
      'Fully customized ERP',
      'Connect your other tools',
      'Priority support',
    ],
    action: 'Contact us',
  },
];

export const faqs = [
  {
    question: 'What does OWLytical build?',
    answer:
      'We build CRM and customized ERP systems with built-in AI agents that take care of repetitive work like lead follow-ups, invoice reminders and stock re-orders.',
  },
  {
    question: 'Do I have to change how my team works?',
    answer:
      'No. We start by mapping your current process and shape modules, fields and approvals around it.',
  },
  {
    question: 'Can it work with the tools we already use?',
    answer:
      'In most cases, yes. Spreadsheets can be imported, and other systems can be connected where they offer an export or API. We check this during the free consultation.',
  },
  {
    question: 'Is our data safe?',
    answer:
      'Access is role-based, actions are logged, and AI agents only act within the permissions you set. Hosting and backup details are agreed per project.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'It depends on scope. A CRM setup is usually quicker than a full ERP. You get a timeline with your quote after the free consultation.',
  },
];
