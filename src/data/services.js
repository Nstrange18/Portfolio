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

// Approved rates are independent NGN/USD prices, never exchange conversions.
export const serviceRates = [
  { id: "landing-page", title: "Landing page", serviceId: "business-websites", startingPrices: { NGN: 120000, USD: 250 } },
  { id: "business-website", title: "Business website", serviceId: "business-websites", startingPrices: { NGN: 250000, USD: 500 } },
  { id: "ecommerce-website", title: "E-commerce website", serviceId: "ecommerce", startingPrices: { NGN: 450000, USD: 900 } },
  { id: "startup-mvp", title: "Startup MVP", serviceId: "mvp", startingPrices: { NGN: 750000, USD: 1500 } },
  { id: "custom-application", title: "Custom web application", serviceId: "web-applications", startingPrices: { NGN: 800000, USD: 1500 } },
  { id: "saas-platform", title: "SaaS platform", serviceId: "web-applications", startingPrices: { NGN: 1200000, USD: 2500 } },
  { id: "backend-api", title: "Backend and API development", serviceId: "backend-apis", startingPrices: { NGN: 200000, USD: 400 } },
  { id: "website-redesign", title: "Website redesign", serviceId: "maintenance", startingPrices: { NGN: 150000, USD: 300 } },
  { id: "website-optimization", title: "Website optimization", serviceId: "maintenance", startingPrices: { NGN: 75000, USD: 150 } },
  { id: "monthly-maintenance", title: "Monthly maintenance", serviceId: "maintenance", billing: "monthly", startingPrices: { NGN: 50000, USD: 100 } },
];

const rate = id => serviceRates.find(item => item.id === id).startingPrices;

export const pricingPackages = [
  {
    id: "website", title: "Website Launch", serviceId: "business-websites", type: "Landing-page starting scope",
    description: "A focused landing page with agreed content and a clear enquiry path. Complete business websites start at a separate rate in the breakdown below.",
    includes: ["Responsive landing-page design and development", "Contact integration and basic SEO", "Testing and launch handover"],
    startingPrices: rate("landing-page"),
  },
  {
    id: "store", title: "Online Store", serviceId: "ecommerce", type: "Agreed store scope",
    description: "A store launch with agreed catalogue size, checkout needs and management tools. Final scope and integrations determine your quotation.",
    includes: ["Product and shopping experience", "Agreed checkout integration", "Order setup and handover"],
    startingPrices: rate("ecommerce-website"),
  },
  {
    id: "custom", title: "Custom Digital Product", serviceId: "mvp", type: "Basic MVP starting scope",
    description: "An MVP focused on one core use case. Larger custom applications and SaaS platforms have separate starting rates and require a detailed scope.",
    includes: ["Discovery and feature prioritisation", "Agreed core journey and milestones", "Testing and product handover"],
    startingPrices: rate("startup-mvp"),
  },
];

export const commercialPolicies = {
  smallPayment: "50% upfront and 50% before final handover.",
  largePayment: "40% upfront, 30% at the agreed milestone and 30% before final handover.",
  classification: "Project classification and milestone requirements are determined in the individual written quotation.",
  terms: [
    "Quotations are valid for 14 days.",
    "Two rounds of revisions are included within the agreed scope.",
    "Additional features and scope changes are quoted separately.",
    "A 30-day bug-fix warranty covers the agreed functionality; ongoing maintenance is billed separately.",
    "Hosting, domains and third-party subscriptions are paid by the client.",
    "Agreed custom source code is transferred after full payment, subject to existing and third-party licences.",
    "Work commences after the initial payment and receipt of required project materials.",
  ],
};

export function formatStartingPrice(plan, currency) {
  const value = plan.startingPrices[currency];
  return Number.isFinite(value) && value > 0
    ? `From ${new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(value)}${plan.billing === "monthly" ? " / month" : ""}`
    : `Request a quote in ${currency}`;
}

export const timelines = ["Exploring options", "Within 1 month", "1-3 months", "3+ months", "Flexible"];
