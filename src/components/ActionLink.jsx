import { Icon } from "./Icon";
import { motion as Motion } from "framer-motion";
import usePointerMotion from "../hooks/usePointerMotion";

export default function ActionLink({ children, href, variant = "primary", icon = "tabler:arrow-up-right", className = "", magnetic = false, ...props }) {
  const content = <>{children}{icon && <Icon className="cta-arrow" icon={icon} aria-hidden="true" />}</>;
  const classes = `action-link action-${variant} ${className}`;
  return magnetic ? <MagneticLink href={href} className={`${classes} magnetic-cta`} {...props}>{content}</MagneticLink> : <a href={href} className={classes} {...props}>{content}</a>;
}

function MagneticLink(props) {
  const pointer = usePointerMotion("magnetic");
  return <Motion.a {...pointer} {...props} />;
}
