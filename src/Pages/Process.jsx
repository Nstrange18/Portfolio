import SectionHeading from "../components/SectionHeading";
import ActionLink from "../components/ActionLink";

const workflow = [
  ["Project discovery", "Tell me what you want to achieve, who it is for and what is getting in the way. We clarify priorities, constraints and the right next step."],
  ["Scope and quotation", "We agree on deliverables, responsibilities, milestones and pricing in writing before development begins."],
  ["Design and development", "I build the agreed solution with review points so you can give feedback as the work takes shape."],
  ["Testing and delivery", "We review the key user journeys, check responsive behaviour and resolve agreed issues before launch and handover."],
  ["Post-launch support", "We agree any handover help, maintenance or further improvements separately, with clear scope and availability."],
];

export default function Process() {
  return <section id="process" tabIndex={-1} className="client-section"><div className="section-shell process-layout">
    <div><SectionHeading label="Working together" title="A practical path from idea to delivery.">You bring the business context. I bring the development experience. We keep decisions and expectations clear along the way.</SectionHeading><ActionLink href="#contact" className="process-action">Discuss your idea</ActionLink><ActionLink href="#projects" variant="secondary" className="process-action">View my work</ActionLink></div>
    <ol className="workflow-list">{workflow.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
  </div></section>;
}
