import ProjectImage from "../components/ProjectImage";
import { Icon } from "@iconify/react";

export default function Hero() {
  return (
    <section id="home" tabIndex={-1} className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-36 pb-20 sm:px-8 sm:pt-44 sm:pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-10">
        <div>
          <p className="text-sm font-medium text-accent">Allen Nwuba / Full-stack developer</p>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[1.08] font-semibold tracking-[-0.045em] text-foreground sm:text-6xl lg:text-7xl">Thoughtful interfaces.<br /><span className="text-foreground/50">Working products.</span></h1>
          <p className="mt-7 max-w-lg text-base leading-8 text-foreground/65 sm:text-lg">I build web applications from the interface to the API, using React, TypeScript, Node.js and NestJS. Based in Enugu, Nigeria.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#projects" className="inline-flex min-h-12 items-center gap-3 rounded-control bg-accent-strong px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent-hover">Explore my work <Icon icon="tabler:arrow-down-right" aria-hidden="true" /></a>
            <a href="/Nwuba_Allen_Full_Stack_Developer_CV.pdf" download className="inline-flex min-h-12 items-center gap-2 rounded-control border border-white/20 px-5 py-3 text-sm font-medium text-foreground/80 transition-colors hover:bg-white/5">Download CV <Icon icon="tabler:download" aria-hidden="true" /></a>
          </div>
          <a href="#contact" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm text-foreground/55 hover:text-accent">Have a role or project in mind? Let's talk <Icon icon="tabler:arrow-up-right" aria-hidden="true" /></a>
        </div>
        <div className="relative mx-auto w-full max-w-lg">
          <div className="rounded-panel border border-border bg-white/[0.025] p-5 sm:p-8">
            <ProjectImage src="/optimized/laptop-1536.webp" srcSet="/optimized/laptop-640.webp 640w, /optimized/laptop-1536.webp 1536w" sizes="(min-width: 1024px) 440px, (min-width: 640px) 448px, calc(100vw - 80px)" loading="eager" alt="A preview of my web development work on a laptop" width="1536" height="1024" fetchPriority="high" className="w-full object-contain" />
            <div className="mt-5 border-t border-border pt-5"><p className="text-sm font-medium text-foreground/85">From idea to implementation</p><p className="mt-2 text-sm leading-6 text-foreground/50">Interfaces, authentication, APIs and deployment.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
