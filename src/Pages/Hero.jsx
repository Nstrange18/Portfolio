import { Icon } from "../components/Icon";
import ProjectImage from "../components/ProjectImage";
import ActionLink from "../components/ActionLink";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { motionSettings } from "../lib/motion";

export default function Hero() {
  const reduced = useReducedMotion();
  return <section id="home" tabIndex={-1} className="hero section-shell">
    <div className="hero-copy">
      <p className="hero-introduction">Hey, I'm Allen Nwuba.</p>
      <Motion.h1 initial={reduced ? false : { clipPath: "inset(0 0 8% 0)", y: 6, opacity: 0.85 }} animate={{ clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : motionSettings.reveal, ease: motionSettings.ease }}>Your idea. My code.<br /><span className="text-accent">Real solutions.</span></Motion.h1>
      <p className="hero-description">I'm a freelance full-stack developer helping businesses, startups and entrepreneurs turn ideas into functional websites, custom applications and digital products.</p>
      <p className="availability"><span aria-hidden="true" />Available for freelance and remote opportunities.</p>
      <div className="hero-actions"><ActionLink href="#contact" magnetic>Start a project</ActionLink><ActionLink href="#projects" variant="secondary" icon="tabler:arrow-down-right">Explore my work</ActionLink></div>
      <a href="/Nwuba_Allen_Full_Stack_Developer_CV.pdf" download className="resume-link">Download my résumé <Icon icon="tabler:download" aria-hidden="true" /></a>
    </div>
    <figure className="hero-portrait">
      <ProjectImage reveal src="/optimized/allen-professional-768.webp" srcSet="/optimized/allen-professional-480.webp 480w, /optimized/allen-professional-768.webp 768w" sizes="(min-width: 1024px) 360px, (min-width: 640px) 400px, calc(100vw - 40px)" width="768" height="960" loading="eager" fetchPriority="high" alt="Allen Nwuba, the developer behind Strange Codes" className="portrait-image" />
      <figcaption><span>Allen Nwuba</span><span>Freelance Full-Stack Developer<br />&amp; Digital Product Builder</span></figcaption>
    </figure>
  </section>;
}
