import { Icon } from "./Icon";
import ProjectScreenshot from "./ProjectScreenshot";
import ProjectCaseStudy from "./ProjectCaseStudy";

export default function FeaturedProject({project}) {
  const flagship=project.id==="vowlink";
  return <article className={"featured-project "+(flagship?"flagship":"")}>
    <div className="featured-overview">
      <div className="featured-preview"><ProjectScreenshot reveal src={project.image} srcSet={project.imageSrcSet} sizes={flagship?"(min-width: 1024px) 700px, 100vw":"(min-width: 768px) 550px, 100vw"} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} className="project-preview" /></div>
      <div className="featured-copy">
        <p className="project-label">{flagship?"Flagship product":project.categoryLabel}</p>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.businessSummary}</p>
        <p className="project-challenge">{project.challenge}</p>
        <dl className="project-facts"><div><dt>Built for</dt><dd>{project.audience}</dd></div><div><dt>My contribution</dt><dd>{project.role}</dd></div></dl>
        <ul className="project-stack" aria-label={project.title+" technologies"}>{project.tech.map(tech=><li key={tech}>{tech}</li>)}</ul>
        <div className="project-links">{project.live&&<a href={project.live} target="_blank" rel="noreferrer" aria-label={"Live demo of "+project.title}>Explore {project.title}<Icon icon="tabler:arrow-up-right" aria-hidden="true" /></a>}{project.github&&<a href={project.github} target="_blank" rel="noreferrer" aria-label={"Source code for "+project.title} className="source-link"><Icon icon="tabler:brand-github" aria-hidden="true" />Source code</a>}</div>
        <p className="project-status">{project.status}</p>
        {project.releaseNote&&<p className="release-note">{project.releaseNote}</p>}
      </div>
    </div>
    <ProjectCaseStudy title={project.title} caseStudy={project.caseStudy} audience={project.audience} role={project.role} />
  </article>;
}
