import { motion as Motion, useReducedMotion } from "framer-motion";
import { motionSettings } from "../lib/motion";

export default function SectionHeading({ label, title, children }) {
  const reduced = useReducedMotion();
  return <div className="section-heading">{label && <p className="section-label">{label}</p>}<h2><Motion.span className="masked-heading" initial={reduced ? false : { clipPath: "inset(0 0 8% 0)", y: 6, opacity: 0.85 }} whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : motionSettings.reveal, ease: motionSettings.ease }}>{title}</Motion.span></h2>{children && <p className="section-intro">{children}</p>}</div>;
}
