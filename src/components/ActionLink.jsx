import { Icon } from "./Icon";

export default function ActionLink({ children, href, variant = "primary", icon = "tabler:arrow-up-right", className = "", ...props }) {
  return <a href={href} className={`action-link action-${variant} ${className}`} {...props}>{children}{icon && <Icon icon={icon} aria-hidden="true" />}</a>;
}
