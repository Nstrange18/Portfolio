import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { motionSettings } from "../lib/motion";

export default function AnimatedPrice({ value, currency }) {
  const reduced = useReducedMotion();
  return <span className="animated-price"><span className="sr-only">{value}</span><span aria-hidden="true" className="price-window"><AnimatePresence initial={false} mode="popLayout"><Motion.span key={currency} initial={reduced ? false : { y: "80%", opacity: 0.65 }} animate={{ y: 0, opacity: 1 }} exit={reduced ? { opacity: 0 } : { y: "-80%", opacity: 0 }} transition={{ duration: reduced ? 0 : motionSettings.settle, ease: motionSettings.ease }}>{value}</Motion.span></AnimatePresence></span></span>;
}
