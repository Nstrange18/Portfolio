import SectionHeading from "../components/SectionHeading";
import EnquiryLink from "../components/EnquiryLink";
import { services } from "../data/services";

export default function Services({ onEnquire }) {
  return <section id="services" tabIndex={-1} className="client-section">
    <div className="section-shell">
      <SectionHeading label="Services" title="Development shaped around your business.">I'm Allen Nwuba, a freelance full-stack developer working with Nigerian and international clients. From a first website to a custom product, we can define the right scope together.</SectionHeading>
      <div className="services-grid">{services.map(service => <article className="service-card" key={service.id}>
        <h3>{service.title}</h3><p>{service.outcome}</p>
        <ul aria-label={`${service.title} typical deliverables`}>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
        <EnquiryLink serviceId={service.id} onEnquire={onEnquire} variant="secondary">{service.cta}</EnquiryLink>
      </article>)}</div>
    </div>
  </section>;
}
