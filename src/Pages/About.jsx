import ProjectImage from "../components/ProjectImage";

const skills = [
  { title: "Interface development", tools: "React, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query" },
  { title: "APIs and data", tools: "Node.js, Express, NestJS, MongoDB, Supabase" },
  { title: "Delivery and collaboration", tools: "Git, GitHub, Vercel, Render, Cloudflare, API documentation" },
];

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="scroll-mt-24 border-t border-border py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10">
        <div>
          <ProjectImage src="/optimized/allen-nwuba-112.webp" srcSet="/optimized/allen-nwuba-112.webp 112w, /optimized/allen-nwuba-224.webp 224w" sizes="112px" alt="Allen Nwuba" width="112" height="112" loading="lazy" className="h-28 w-28 rounded-panel object-cover ring-1 ring-white/15" />
          <p className="mt-7 text-sm font-medium text-accent">About & skills</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">The developer behind Strange Codes.</h2>
        </div>
        <div>
          <p className="max-w-prose text-base leading-8 text-foreground/70">I'm Allen Nwuba, the developer behind Strange Codes. I build websites, full-stack applications and digital products that turn practical problems into usable software.</p>
          <p className="mt-4 max-w-prose text-base leading-8 text-foreground/60">My experience spans frontend development, backend engineering, API integrations, product development and technical mentoring. I enjoy understanding the problem behind a feature, not just writing the code that makes it work.</p>
          <p className="mt-4 max-w-prose text-base leading-8 text-muted">I contribute to Delobie as part of the team at FocusGrid and teach frontend development through Grid Academy. My Computer Science coursework and final-year requirements were completed in November 2026, pending formal graduation.</p>
          <a href="/Nwuba_Allen_Full_Stack_Developer_CV.pdf" download className="resume-link">Download my résumé</a>
          <dl className="mt-8 divide-y divide-white/10 border-t border-border">
            {skills.map(({ title, tools }) => <div key={title} className="grid gap-2 py-5 sm:grid-cols-[11rem_1fr]"><dt className="text-sm font-medium text-foreground/90">{title}</dt><dd className="text-sm leading-7 text-foreground/55">{tools}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}
