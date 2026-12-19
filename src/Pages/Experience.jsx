import { motion as Motion, useReducedMotion } from "framer-motion";
import { Icon } from "../components/Icon";
import { motionSettings } from "../lib/motion";

const Experience = () => {
  const reduceMotion = useReducedMotion();
  const experiences = [
    {
      id: 1,
      role: "Full-Stack Developer",
      company: "FocusGrid",
      duration: "August 2026 - Present",
      employment: "Full-time",
      description: "Contributed to the completed and deployed Delobie platform as a Full-Stack Developer within the FocusGrid team, working on application interfaces and product development.",
    },
    {
      id: 2,
      role: "Frontend Tutor",
      company: "Grid Academy | FocusGrid",
      duration: "July 2026 - Present",
      description: "Teach four students HTML, CSS, JavaScript, React and Tailwind CSS, helping them build their frontend development skills.",
    },
    {
      id: 3,
      role: "Full-Stack Development Intern",
      company: "Tenece Professional Services",
      duration: "June - November 2025",
      employment: "Industrial training",
      description: "Applied React and full-stack development skills during an industrial training placement.",
    },
  ];
  const education = [
    { title: "B.Sc. Computer Science", institution: "University of Nigeria, Nsukka", type: "University study", status: "Academic work complete", detail: "Final-year defence completed. Formal graduation and clearance are pending." },
    { title: "Computer Programming Coursework", institution: "Aptech Education Center", type: "Professional coursework", status: "Completed 2022", detail: "Computer programming coursework completed at Aptech Education Center." },
  ];

  return (
    <section id="experience" tabIndex={-1} className="relative scroll-mt-24 overflow-hidden border-t border-border py-16 sm:py-20">
      <div className="absolute inset-0 bg-background" />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-4 mb-16">
          <div className="h-px flex-1 bg-border" />
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Experience
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="relative border-l border-border pl-6 sm:pl-8 ml-4 sm:ml-6">
          {experiences.map((exp) => (
            <Motion.div
              key={exp.id}
              initial={reduceMotion ? false : { opacity: 0, x: -motionSettings.entrance }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: reduceMotion ? 0 : motionSettings.reveal, ease: motionSettings.ease }}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="absolute -left-7.75 sm:-left-9.75 top-1.5 h-3 w-3 rounded-full border-2 border-background bg-accent ring-4 ring-border" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                <span className="text-sm font-medium text-muted bg-surface px-3 py-1 rounded-full w-fit mt-2 sm:mt-0 border border-border">
                  {exp.duration}
                </span>
              </div>

              <h4 className="text-muted font-medium mb-3">{exp.company}</h4>
              {exp.employment && (
                <p className="mb-3 text-sm text-accent">{exp.employment}</p>
              )}
              <p className="text-muted text-sm leading-relaxed">
                {exp.description}
              </p>
            </Motion.div>
          ))}
        </div>
        <div id="education" className="education-section">
          <div className="education-heading"><h3>Education & training</h3><a href="#credentials">View credentials <Icon icon="tabler:arrow-up-right" className="h-4 w-4" /></a></div>
          <div className="education-grid">
            {education.map((item) => <article className="education-card" key={item.title}><p className="education-type">{item.type}</p><h4>{item.title}</h4><p className="education-institution">{item.institution}</p><div className="education-status"><p>{item.status}</p><p>{item.detail}</p></div></article>)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
