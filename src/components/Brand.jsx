export default function Brand({ className = "" }) {
  return <span className={`brand ${className}`}><span aria-hidden="true">strange<span className="text-accent">codes</span><span className="brand-period">.</span></span><span className="sr-only">Strange Codes</span></span>;
}
