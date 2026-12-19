import { motion as Motion, useReducedMotion } from "framer-motion";
import { motionSettings } from "../lib/motion";

export default function SelectionIndicator({ id, className = "" }) {
  const reduced = useReducedMotion();
  return <Motion.span aria-hidden="true" className={`selection-indicator ${className}`} layoutId={reduced ? undefined : id} transition={reduced ? { duration: 0 } : motionSettings.spring} />;
}
