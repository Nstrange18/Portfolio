export default function SectionHeading({ label, title, children }) {
  return <div className="section-heading">{label && <p className="section-label">{label}</p>}<h2>{title}</h2>{children && <p className="section-intro">{children}</p>}</div>;
}
