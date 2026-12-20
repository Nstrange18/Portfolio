import SectionHeading from "../components/SectionHeading";
import DisclosureIcon from "../components/DisclosureIcon";
import { faqs } from "../data/faqs";

export default function FAQ() {
  return <section id="faq" tabIndex={-1} className="client-section faq-section"><div className="section-shell faq-layout">
    <SectionHeading label="Before we begin" title="A few useful answers.">Clear expectations make better projects. We agree the details that matter to your project in writing.</SectionHeading>
    <div className="faq-list">{faqs.map(item => <details key={item.question}><summary>{item.question}<DisclosureIcon /></summary><p>{item.answer}</p></details>)}</div>
  </div></section>;
}
