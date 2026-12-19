import { Icon } from "./Icon";
import ProjectScreenshot from "./ProjectScreenshot";

export default function ProjectCard({ title, description, tech, image, imageAlt, imageSrcSet, imageWidth, imageHeight, role, github, live, status }) {
  return <article className="secondary-card">
    <ProjectScreenshot src={image} srcSet={imageSrcSet} sizes="(min-width: 1280px) 380px, (min-width: 768px) 45vw, 100vw" alt={imageAlt || `${title} application preview`} width={imageWidth || 1280} height={imageHeight || 640} className="aspect-[2/1] w-full rounded-control bg-surface object-contain" />
    <div className="flex flex-1 flex-col pt-5">
      <p className={status === "Completed" ? "text-xs text-success" : "text-xs text-warning"}>{status}</p>
      <h3 className="mt-2 font-semibold tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
      <p className="mt-3 text-xs leading-6 text-muted">{role}</p>
      <ul className="project-stack" aria-label={`${title} technologies`}>{tech.map(item => <li key={item}>{item}</li>)}</ul>
      <div className="project-links mt-auto pt-4">
        {live && <a href={live} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${title}`}>Live demo <Icon icon="tabler:arrow-up-right" aria-hidden="true" /></a>}
        {github && <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`Source code for ${title}`} className="source-link"><Icon icon="tabler:brand-github" aria-hidden="true" /> Source code</a>}
        {status === "Pending" && !live && !github && <p className="py-3 text-xs text-muted">Public demo coming soon</p>}
      </div>
    </div>
  </article>;
}
