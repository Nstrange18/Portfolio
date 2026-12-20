import SectionHeading from "../components/SectionHeading";
import EnquiryLink from "../components/EnquiryLink";
import { services } from "../data/services";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { motionSettings } from "../lib/motion";

export default function Services({ onEnquire }) {
  const reduced = useReducedMotion();
  return <section id="services" tabIndex={-1} className="client-section">
    <div className="section-shell">
      <SectionHeading label="Services" title="Development shaped around your business.">I'm Allen Nwuba, a freelance full-stack developer working with Nigerian and international clients. From a first website to a custom product, we can define the right scope together.</SectionHeading>
      <div className="services-grid">{services.map((service, index) => <Motion.article className="service-card" key={service.id} initial={reduced ? false : { y: motionSettings.entrance, opacity: 0.85 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduced ? 0 : motionSettings.reveal, delay: reduced ? 0 : Math.min(index * motionSettings.stagger, motionSettings.staggerLimit), ease: motionSettings.ease }}>
        <h3>{service.title}</h3><p>{service.outcome}</p>
        <ul aria-label={`${service.title} typical deliverables`}>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
        <EnquiryLink serviceId={service.id} onEnquire={onEnquire} variant="secondary">{service.cta}</EnquiryLink>
      </Motion.article>)}</div>
    </div>
  </section>;
}
