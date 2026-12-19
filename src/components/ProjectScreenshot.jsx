import { motion as Motion } from "framer-motion";
import usePointerMotion from "../hooks/usePointerMotion";
import ProjectImage from "./ProjectImage";

export default function ProjectScreenshot(props) {
  const pointer = usePointerMotion("tilt");
  return <Motion.div className="project-screenshot" {...pointer}><ProjectImage {...props} /></Motion.div>;
}
