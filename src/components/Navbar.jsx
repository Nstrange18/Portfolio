import { Icon } from "./Icon";
import { useEffect, useRef, useState } from "react";
import Brand from "./Brand";
import ActionLink from "./ActionLink";
import ThemeToggle from "./ThemeToggle";
import { motion as Motion, useReducedMotion, useScroll } from "framer-motion";
import SelectionIndicator from "./SelectionIndicator";
import { motionSettings } from "../lib/motion";

const links = [{href:"#services",label:"Services"},{href:"#projects",label:"Work"},{href:"#pricing",label:"Pricing"},{href:"#about",label:"About"},{href:"#experience",label:"Experience"},{href:"#contact",label:"Contact"}];

export default function Navbar() {
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState("home");
  const menuButton=useRef(null);
  const reduced=useReducedMotion();
  const { scrollYProgress }=useScroll();

  useEffect(()=>{
    const sections=[...document.querySelectorAll("main > section")];
    let observer;
    const updateActive=()=>{
      const visible=sections.filter(section=>{
        const rect=section.getBoundingClientRect();
        return rect.top<=160 && rect.bottom>80;
      });
      if(visible.length) setActive(visible.at(-1).id);
    };
    const observe=()=>{
      observer?.disconnect();
      // Pixel margins keep the reading band stable across narrow viewports.
      observer=new IntersectionObserver(updateActive,{rootMargin:`-80px 0px -${Math.max(0,window.innerHeight-160)}px 0px`,threshold:0});
      sections.forEach(section=>observer.observe(section));
      updateActive();
    };
    observe();
    window.addEventListener("resize",observe);
    return ()=>{observer.disconnect();window.removeEventListener("resize",observe);};
  },[]);

  useEffect(()=>{
    if(!open) return;
    const onKeyDown=event=>{if(event.key==="Escape"){setOpen(false);menuButton.current?.focus();}};
    const desktop=window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop=event=>{if(event.matches)setOpen(false);};
    document.addEventListener("keydown",onKeyDown);
    desktop.addEventListener("change",closeOnDesktop);
    return ()=>{document.removeEventListener("keydown",onKeyDown);desktop.removeEventListener("change",closeOnDesktop);};
  },[open]);

  const navigate=(event,href)=>{
    setOpen(false);
    if(!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey) document.querySelector(href)?.focus({preventScroll:true});
  };

  return <nav aria-label="Main navigation" className="site-nav">
    <div className="nav-inner section-shell">
      <a href="#home" aria-label="Strange Codes home" className="brand-link"><Brand /></a>
      <div className="desktop-nav">{links.map(link=><a key={link.href} href={link.href} aria-current={active===link.href.slice(1)?"location":undefined} className="nav-link">{link.label}{active===link.href.slice(1)&&<SelectionIndicator id="active-navigation" className="nav-indicator" />}</a>)}<a href="/Nwuba_Allen_Full_Stack_Developer_CV.pdf" download className="nav-link" aria-label="Download Allen Nwuba’s CV">CV <Icon icon="tabler:download" aria-hidden="true" /></a></div>
      <div className="nav-actions"><ThemeToggle /><ActionLink href="#contact" className="nav-project-action">Start a project</ActionLink><button ref={menuButton} type="button" onClick={()=>setOpen(value=>!value)} className="menu-button" aria-label="Toggle menu" aria-expanded={open} aria-controls="mobile-menu"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><Motion.path initial={false} animate={{ d: open ? "M6 6L18 18M12 12L12 12M6 18L18 6" : "M4 6L20 6M4 12L20 12M4 18L20 18" }} transition={{ duration: reduced ? 0 : motionSettings.settle, ease: motionSettings.ease }} /></svg></button></div>
    </div>
    <Motion.div id="mobile-menu" aria-hidden={!open} inert={!open} data-open={open} initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0, scale: open ? 1 : 0.98 }} transition={{ duration: reduced ? 0 : motionSettings.settle, ease: motionSettings.ease }} className="mobile-menu">
      <div className="section-shell">{links.map(link=><a key={link.href} href={link.href} onClick={event=>navigate(event,link.href)} aria-current={active===link.href.slice(1)?"location":undefined} className="nav-link">{link.label}</a>)}<a href="/Nwuba_Allen_Full_Stack_Developer_CV.pdf" download className="nav-link" onClick={()=>setOpen(false)}>Download CV <Icon icon="tabler:download" aria-hidden="true" /></a><ActionLink href="#contact" onClick={event=>navigate(event,"#contact")}>Start a project</ActionLink></div>
    </Motion.div>
    <Motion.div className="reading-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
  </nav>;
}
