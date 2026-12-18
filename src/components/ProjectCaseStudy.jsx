import { Icon } from "./Icon";

export default function ProjectCaseStudy({ title, caseStudy }) {
  return <details className="project-case-study group">
    <summary><span>{title} case study</span><Icon icon="tabler:plus" className="transition-transform group-open:rotate-45" aria-hidden="true" /></summary>
    <dl>{[["The problem", caseStudy.problem], ["What I built", caseStudy.solution], ["Technical decision", caseStudy.decision]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </details>;
}
