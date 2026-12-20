import { useEffect, useRef, useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { Icon } from "./Icon";
import ProjectImage from "./ProjectImage";
import { motionSettings } from "../lib/motion";

export default function CredentialDialog({ item, origin, trigger, onClose }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const [closing, setClosing] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const reduced = useReducedMotion();
  const pdf = item.full.endsWith(".pdf");
  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbar = innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar) document.body.style.paddingRight = `${scrollbar}px`;
    element.showModal();
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [trigger]);
  const requestClose = () => setClosing(true);
  const trapFocus = event => {
    if (event.key !== "Tab") return;
    const controls = [...dialog.current.querySelectorAll('button:not(:disabled), a[href], [tabindex="0"]')].filter(element => element.getClientRects().length);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) {
      event.preventDefault(); last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first?.focus();
    }
  };

  return <dialog ref={dialog} className="credential-dialog" aria-labelledby="credential-dialog-title" aria-describedby="credential-dialog-description" data-closing={closing} onKeyDown={trapFocus} onCancel={event => { event.preventDefault(); requestClose(); }} onClick={event => { if (event.target === event.currentTarget) requestClose(); }}>
    <Motion.div className="credential-lightbox" style={{ transformOrigin: `${origin.x}% ${origin.y}%` }} initial={reduced ? false : { opacity: 0, scale: 0.94, y: 8 }} animate={closing ? { opacity: 0, scale: reduced ? 1 : 0.96, y: reduced ? 0 : 8 } : { opacity: 1, scale: 1, y: 0 }} transition={{ duration: reduced ? 0 : motionSettings.settle, ease: motionSettings.ease }} onAnimationComplete={() => { if (closing) onClose(); }}>
      <header className="credential-dialog-heading"><div><p className="credential-category">{item.category}</p><h3 id="credential-dialog-title">{item.title}</h3><p id="credential-dialog-description">{item.issuer}{item.date ? ` · ${item.date}` : ""}{pdf ? " · PDF credential shown as an image preview" : ""}</p></div><button ref={closeButton} type="button" onClick={requestClose} className="credential-close" aria-label="Close credential"><Icon icon="tabler:x" /></button></header>
      <div className="credential-toolbar"><button type="button" onClick={() => setZoomed(value => !value)}><Icon icon={zoomed ? "tabler:zoom-out" : "tabler:zoom-in"} />{zoomed ? "Zoom out" : "Zoom in"}</button><a href={item.full} target="_blank" rel="noreferrer">Open original {pdf ? "PDF" : "image"}<Icon icon="tabler:arrow-up-right" /><span className="sr-only"> (new tab)</span></a></div>
      {item.detail && <p className="credential-dialog-detail">{item.detail}</p>}
      <div className={`credential-viewer ${zoomed ? "is-zoomed" : ""}`} tabIndex={0} aria-label="Credential image viewer; scroll to explore when zoomed">
        <ProjectImage src={pdf ? item.preview || item.image : item.full} alt={`${item.title} credential awarded to Allen Nwuba`} width={item.width} height={item.height} className="credential-asset" loading="eager" />
      </div>
    </Motion.div>
  </dialog>;
}
