type Service = {
  id: string;
  name: string;
  price: string;
  description: string;
  action?: string;
  features?: string[];
};

export const packages = [
  {
    id: "starter",
    name: "Starter Website",
    price: "£349",
    description:
      "A professional online presence for sole traders, small businesses, independent professionals and startups.",
    action: "Get started",
    features: [
      "Professionally designed single-page website",
      "Responsive on mobile, tablet and desktop",
      "Customer enquiry form",
      "Local SEO fundamentals",
      "Performance optimisation",
      "Deployment and launch",
    ],
  },
  {
    id: "business",
    name: "Business Website",
    price: "£699",
    description:
      "Show what your business does, explain each service and give potential customers a clear way to enquire.",
    action: "Discuss your project",
    features: [
      "Everything in Starter",
      "5–7 professionally designed pages",
      "Dedicated service pages",
      "Consistent business branding",
      "Optimised images and media",
      "Enhanced on-page SEO",
      "Website analytics integration",
      "Clear navigation and calls to action",
    ],
  },
  {
    id: "plus",
    name: "Business Plus",
    price: "£1,199",
    description:
      "A flexible site for businesses that want more functionality and control over their own content.",
    action: "Discuss your requirements",
    features: [
      "Everything in Business",
      "Expanded website structure",
      "Content management system (CMS)",
      "Additional third-party integrations",
      "Content development and refinement",
      "Enhanced functionality",
      "Maintainable architecture",
      "CMS guidance and handover",
    ],
  },
] satisfies Service[];

export const maintenance = {
  id: "maintenance",
  name: "Managed Maintenance",
  price: "£39/month",
  description:
    "Keep your website running smoothly without having to manage the technical details yourself.",
  action: "Enquire about maintenance",
  features: [
    "Website availability monitoring",
    "Routine dependency updates",
    "Security and maintenance checks",
    "Deployment management",
    "Limited content updates",
    "Technical support within an agreed scope",
  ],
} satisfies Service;

export const audits = [
  {
    id: "performance",
    name: "Website Performance Audit",
    price: "£99",
    description:
      "Find out what slows your site down. I review Core Web Vitals, mobile loading, image optimisation and JavaScript and CSS efficiency, then prioritise improvements.",
  },
  {
    id: "accessibility",
    name: "Accessibility Review",
    price: "£149",
    description:
      "Selected manual and automated checks cover keyboard navigation, colour contrast, semantic HTML and forms. You receive a prioritised list of fixes.",
  },
  {
    id: "bugs",
    name: "Website Bug-Fixing Package",
    price: "£149–£299",
    description:
      "I diagnose responsive layout problems, broken features, form failures, JavaScript errors and API integration issues, then verify the agreed fixes.",
  },
  {
    id: "react",
    name: "React & Next.js Modernisation",
    price: "£300–£800",
    description:
      "I review component architecture, refactor legacy code, update dependencies, improve TypeScript and rendering, and test for regressions.",
  },
  {
    id: "django",
    name: "Django API Performance Review",
    price: "£250–£500",
    description:
      "I benchmark endpoints, profile database queries, check for N+1 queries and review ORM optimisation, serializer efficiency and pagination.",
  },
  {
    id: "testing",
    name: "Automated Test Suite Implementation",
    price: "£250–£600",
    description:
      "Protect critical workflows with agreed unit, integration, API and end-to-end tests. I can integrate them into your continuous integration pipeline where appropriate.",
  },
  {
    id: "migration",
    name: "Database Migration",
    price: "£200–£500",
    description:
      "I assess the database, plan backups and rollback, migrate the schema and data, verify integrity and run post-migration tests.",
  },
] satisfies Service[];

export const custom = {
  id: "custom",
  name: "Custom Web Applications",
  price: "Individually scoped and quoted.",
  description:
    "I build software around the way your team works. If orders move between spreadsheets, emails and separate systems, a custom application can bring those steps together.",
  action: "Let's discuss your idea",
  features: [
    "Customer portals and dashboards",
    "Booking and scheduling systems",
    "Business process automation",
    "Internal management applications",
    "Data visualisation and reporting platforms",
    "REST API development and integration",
    "Database-driven applications",
  ],
} satisfies Service;

export const categories = [
  {
    id: "websites",
    name: "Website Development",
    rate: "From " + packages[0].price,
  },
  { id: "applications", name: custom.name, rate: "Request a quote" },
  {
    id: "audits",
    name: "Website & Software Auditing",
    rate: "From " + audits[0].price,
  },
  {
    id: "maintenance",
    name: "Ongoing Maintenance",
    rate: "From " + maintenance.price,
  },
];

export const catalogue = [...packages, maintenance, ...audits, custom];
export const options = catalogue.map(({ id, name }) => ({ id, name }));

export const stages = [
  ["Discovery", "We identify your business goals, users and requirements."],
  [
    "Design & Planning",
    "We agree the visual direction, technical approach and scope.",
  ],
  ["Development", "I build the agreed website or application."],
  [
    "Testing & Refinement",
    "I check functionality, responsiveness and usability, then refine the details.",
  ],
  [
    "Launch & Support",
    "I deploy the solution and walk you through handover and support options.",
  ],
];

export const questions = [
  [
    "How much does a website cost?",
    "A single-page site starts at " +
      packages[0].price +
      ". The final quote depends on the pages, content and functionality you need.",
  ],
  [
    "How long will development take?",
    "A single page with content ready usually takes less time than a multi-page site with integrations. I’ll estimate the schedule after reviewing your brief, content and feedback needs.",
  ],
  [
    "Will my website work on mobile?",
    "All website packages include responsive layouts for phones, tablets and desktops.",
  ],
  [
    "Can I update the content myself?",
    "Business Plus includes a content management system and guidance on making changes.",
  ],
  [
    "Who owns the domain and hosting accounts?",
    "I recommend registering both in your business’s name. We’ll agree ownership, access and handover before work begins.",
  ],
  [
    "Is search engine optimisation included?",
    "Starter covers local SEO fundamentals. Business and Business Plus include enhanced on-page SEO. Search rankings depend on many factors and cannot be guaranteed.",
  ],
  [
    "Can you improve my existing website?",
    "Yes. We can start with a review or a specific problem, such as a slow page or a broken enquiry form.",
  ],
  [
    "Can we work together remotely?",
    "Yes. I work remotely with clients throughout the UK, including Sheffield and South Yorkshire.",
  ],
  [
    "Do you build custom applications?",
    "Yes. Tell me about the task your team needs to complete and the systems you already use. I’ll scope a solution around them.",
  ],
  [
    "Do you offer ongoing maintenance?",
    "Managed Maintenance is " +
      maintenance.price +
      " and covers monitoring, updates and support within an agreed scope.",
  ],
  [
    "How do I get started?",
    "Request a free quote and share your goals, any existing website and your preferred timescale. We can discuss the details in a free initial consultation.",
  ],
];
