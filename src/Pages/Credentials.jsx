import SectionHeading from '../components/SectionHeading';
import { credentials } from '../data/credentials';
import ProjectImage from '../components/ProjectImage';

export default function Credentials() {
  return <section id="credentials" tabIndex={-1} className="client-section border-t border-border"><div className="section-shell">
    <SectionHeading label="Credentials & recognition" title="Learning, contribution & recognition." />
    <div className="credential-list">{credentials.map(item => <details className="credential" key={item.id}>
      <summary><span><span className="credential-title">{item.title}</span><span className="credential-meta">{item.issuer}{item.date ? ` · ${item.date}` : ''}</span></span><span className="credential-action">View<span className="sr-only"> {item.title} credential</span></span></summary>
      <div className="credential-preview">{item.detail && <p>{item.detail}</p>}<ProjectImage src={item.image} alt={`${item.title} credential awarded to Allen Nwuba`} width={item.width} height={item.height} className="credential-image" /><a href={item.full} target="_blank" rel="noreferrer">Open full credential<span className="sr-only">: {item.title} (new tab)</span></a></div>
    </details>)}</div>
  </div></section>;
}
