import ActionLink from "./ActionLink";

export default function EnquiryLink({ serviceId, onEnquire, children, ...props }) {
  return <ActionLink href="#contact" {...props} onClick={event => {
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      onEnquire(serviceId);
      document.getElementById("contact")?.focus({ preventScroll: true });
    }
  }}>{children}</ActionLink>;
}
