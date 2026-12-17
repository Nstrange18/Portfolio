import { Icon } from "@iconify/react";
import ProjectImage from "./ProjectImage";

const ProjectCard = ({
  title,
  description,
  tech,
  image,
  imageAlt,
  imageSrcSet,
  imageWidth,
  imageHeight,
  role,
  github,
  live,
  status,
}) => {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-panel border border-border bg-white/[0.035] transition-colors duration-300 hover:border-white/25">

      <div className="relative">
        {image ? <ProjectImage
          src={image}
          srcSet={imageSrcSet}
          sizes="(min-width: 1280px) 580px, (min-width: 768px) 45vw, 100vw"
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          loading="lazy"
          className="aspect-video w-full bg-white/5 object-contain transition-opacity group-hover:opacity-90"
        /> : (
          <div className="flex aspect-video flex-col justify-end bg-surface p-8 sm:p-10">
            <span className="text-sm font-medium text-accent">
              {status === "Pending" ? "In development" : "Selected project"}
            </span>
            <span className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</span>
          </div>
        )}
        {status && (
          <span
            className={`absolute right-3 top-3 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md transition-all ${
              status === "Completed"
                ? "border-emerald-500/30 bg-black/60 text-success"
                : "border-orange-500/30 bg-black/60 text-warning"
            }`}
          >
            {status}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h3>

        <p className="mt-3 max-w-prose text-sm leading-7 text-foreground/70">{description}</p>
        <p className="mt-3 text-sm text-muted">{role}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {tech.map((t, i) => (
            <span
              key={i}
              className="rounded-full bg-white/10 px-3 py-1 text-xs text-foreground/70"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-6 pt-7">
          {status === "Pending" && !live && !github && (
            <p className="text-sm text-foreground/50">Public demo coming soon</p>
          )}
          {live && <a href={live} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${title}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
            Live demo <Icon icon="tabler:arrow-up-right" className="text-lg" />
          </a>}
          {github && <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`Source code for ${title}`} className="inline-flex min-h-11 items-center gap-2 text-sm text-foreground/70 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
            <Icon icon="tabler:brand-github" className="text-lg" /> Source code
          </a>}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
