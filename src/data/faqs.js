import { commercialPolicies } from "./services";

export const faqs = [
  { question: "How do I start a project?", answer: "Use the project enquiry form to share your goal, preferred service, estimated budget and timeline. If the scope is still taking shape, choose a relevant service and enter Not sure yet for your budget. You can also email me directly." },
  { question: "What determines the final price?", answer: "The number of pages or features, design requirements, integrations, content needs and technical complexity all affect the quotation. Public packages are starting points for discussion; the deliverables and final price are agreed before work begins." },
  { question: "How long does a project take?", answer: "Timelines depend on scope, available content, integration requirements and review turnaround. After discovery, we agree a realistic schedule and milestones. A requested launch date is a planning input, rather than a delivery guarantee." },
  { question: "Can we work together remotely or internationally?", answer: "Yes. I am available for Nigerian and international projects and remote opportunities. We can agree suitable communication tools, review times and a working schedule around our time zones." },
  { question: "Who handles hosting and the domain?", answer: "Hosting, domains and third-party subscriptions are paid by the client. Setup, account ownership and deployment responsibilities are agreed during scoping; I can help with the agreed deployment and handover work." },
  { question: "How are revisions and scope changes handled?", answer: "Two rounds of revisions are included within the agreed scope. Additional features and scope changes are quoted separately, including any effect on price and timeline." },
  { question: "What happens after launch?", answer: "A 30-day bug-fix warranty covers the agreed functionality. Ongoing maintenance is billed separately, with scope and availability agreed in writing." },
  { question: "Who owns the source code and deliverables?", answer: "Agreed custom source code is transferred after full payment, subject to existing and third-party licences. Repository access and handover details are defined in the written quotation." },
  { question: "How do payments work?", answer: `Small projects: ${commercialPolicies.smallPayment} Large projects: ${commercialPolicies.largePayment} ${commercialPolicies.classification} Quotations are valid for 14 days. Work begins after the initial payment and receipt of required project materials.` },
];
