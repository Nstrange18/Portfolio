import { motion as Motion, useReducedMotion } from "framer-motion";
import { motionSettings } from "../lib/motion";

export default function SectionHeading({ label, title, children }) {
  const reduced = useReducedMotion();
  return <Motion.div className="section-heading" initial={reduced ? false : { opacity: 0, y: motionSettings.entrance }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : motionSettings.reveal, ease: motionSettings.ease }}>{label && <p className="section-label">{label}</p>}<h2>{title}</h2>{children && <p className="section-intro">{children}</p>}</Motion.div>;
}
