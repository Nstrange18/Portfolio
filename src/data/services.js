// Public rates stay null until Allen approves NGN and USD amounts separately.
// USD values are independent prices, never a live currency conversion.
export const currencies = ["NGN", "USD"];

export const services = [
  {
    id: "business-websites", title: "Business websites & landing pages",
    outcome: "Give your business a credible home online and a clear path from visitor to enquiry.",
    deliverables: ["Responsive pages built around your content", "Clear calls to action and contact integration", "Basic on-page SEO and launch handover"],
    cta: "Plan my website",
  },
  {
    id: "ecommerce", title: "E-commerce development",
    outcome: "Help customers explore your products and place orders through a store shaped around your business.",
    deliverables: ["Product catalogue and shopping experience", "Checkout and payment-provider integration", "Order-management setup and handover"],
    cta: "Discuss my store",
  },
  {
    id: "web-applications", title: "Custom web applications & SaaS",
    outcome: "Turn a business workflow or product idea into an application your users can work with.",
    deliverables: ["User journeys, dashboards and account flows", "Backend APIs and data modelling", "Agreed integrations and deployment handover"],
    cta: "Discuss my application",
  },
  {
    id: "mvp", title: "MVP development for startups",
    outcome: "Bring the essential version of your idea to life so you can put it in front of users and learn.",
    deliverables: ["Prioritised scope around the core use case", "A usable first product with agreed features", "Testing, release handover and next-step backlog"],
    cta: "Discuss my MVP",
  },
  {
    id: "backend-apis", title: "Backend development & API integrations",
    outcome: "Connect your interface, data and external services with a backend built around your requirements.",
    deliverables: ["API endpoints and database integration", "Authentication and access controls where needed", "Integration testing and API documentation"],
    cta: "Discuss my backend",
  },
  {
    id: "maintenance", title: "Redesign, optimization & maintenance",
    outcome: "Improve an existing website's usability, speed and reliability without losing what already works.",
    deliverables: ["Review of the existing site and priorities", "Agreed design, performance or bug fixes", "Maintenance scope and handover notes"],
    cta: "Review my website",
  },
];

export const pricingPackages = [
  {
    id: "website", title: "Website launch", serviceId: "business-websites", type: "Fixed scope",
    description: "A business website or landing page with an agreed page count, content and revision allowance.",
    includes: ["Responsive design and development", "Contact integration and basic SEO", "Testing and launch handover"],
    startingPrices: { NGN: null, USD: null },
  },
  {
    id: "store", title: "Online store", serviceId: "ecommerce", type: "Fixed scope",
    description: "A store launch with agreed catalogue size, checkout needs and management tools.",
    includes: ["Product and shopping experience", "Agreed checkout integration", "Order setup and handover"],
    startingPrices: { NGN: null, USD: null },
  },
  {
    id: "custom", title: "Custom product & ongoing work", serviceId: "web-applications", type: "Custom quotation",
    description: "Applications, SaaS, MVPs, API work and maintenance scoped around the problem you need to solve.",
    includes: ["Discovery and feature prioritisation", "Milestones and deliverables agreed in writing", "Support options scoped separately"],
    startingPrices: { NGN: null, USD: null },
  },
];

export function formatStartingPrice(plan, currency) {
  const value = plan.startingPrices[currency];
  return Number.isFinite(value) && value > 0
    ? `From ${new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(value)}`
    : `Request a quote in ${currency}`;
}

export const timelines = ["Exploring options", "Within 1 month", "1-3 months", "3+ months", "Flexible"];
