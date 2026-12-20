import SectionHeading from '../components/SectionHeading';
import { credentials } from '../data/credentials';
import { useState } from 'react';
import { Icon } from '../components/Icon';
import CredentialDialog from '../components/CredentialDialog';

export default function Credentials() {
  const [selected, setSelected] = useState(null);
  const open = (item, event) => {
    const trigger = event.currentTarget;
    const rect = trigger.getBoundingClientRect();
    setSelected({ item, trigger, origin: { x: (rect.left + rect.width / 2) / innerWidth * 100, y: (rect.top + rect.height / 2) / innerHeight * 100 } });
  };
  return <section id="credentials" tabIndex={-1} className="client-section border-t border-border"><div className="section-shell">
    <SectionHeading label="Credentials & recognition" title="Learning, contribution & recognition." />
    <div className="credential-cards">{credentials.map(item => <article className="credential-card" key={item.id}>
      <div className="credential-card-top"><Icon icon={item.icon} /><p className="credential-category">{item.category}</p></div><h3>{item.title}</h3><p className="credential-issuer">{item.issuer}</p><p className="credential-date">{item.date || "Date not listed on credential"}</p><button className="credential-action" type="button" onClick={event => open(item, event)}>View credential<Icon icon="tabler:arrow-up-right" /><span className="sr-only">: {item.title}</span></button>
    </article>)}</div>
    {selected && <CredentialDialog key={selected.item.id} {...selected} onClose={() => setSelected(null)} />}
  </div></section>;
}
