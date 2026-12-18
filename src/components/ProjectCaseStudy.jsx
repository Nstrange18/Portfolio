import { Icon } from "./Icon";

export default function ProjectCaseStudy({ title, caseStudy, audience, role }) {
  const sections = [
    ["The problem", caseStudy.problem],
    ["Intended users", audience],
    ["My role & responsibilities", caseStudy.responsibilities || role || caseStudy.role],
    ["The solution", caseStudy.solution],
    ["Technical implementation", caseStudy.decision],
    ["Key functionality", caseStudy.functionality],
    ["Challenges & lessons", caseStudy.lessons],
    ["Verified project outcomes", caseStudy.outcomes],
  ].filter(([, value]) => Boolean(value));
  return <details className="project-case-study group">
    <summary><span>{title} case study</span><Icon icon="tabler:plus" className="transition-transform group-open:rotate-45" aria-hidden="true" /></summary>
    <dl>{sections.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </details>;
}
