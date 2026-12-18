import { useState } from "react";
import { motion as Motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { featuredProjects, otherProjects } from "../data/projects";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import FeaturedProject from "../components/FeaturedProject";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const reduceMotion = useReducedMotion();


  const filters = ["All", "Full-Stack", "Front-End", "Completed", "Pending"];

  const filteredProjects = otherProjects.filter((project) =>
    activeFilter === "All" || project.category === activeFilter || project.status === activeFilter
  );

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28"
    >
      <div className="absolute inset-0 bg-background/80" />

      <div className="pointer-events-none absolute -right-40 top-10 h-130 w-130 rounded-full  blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-55 h-130 w-130 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading label="Selected work" title="Practical problems. Working products.">A closer look at the products I build, the people they serve and the thinking behind them.</SectionHeading>

        <div className="featured-grid">{featuredProjects.map(project => <FeaturedProject key={project.id} project={project} />)}</div>

        <div className="mt-20 border-t border-border pt-12">
          <h3 className="text-2xl font-semibold tracking-tight text-foreground">More from the workbench</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-foreground/60">A wider collection of applications and websites. Pending projects are still in development; their screenshots show work in progress.</p>
        </div>
        {/* Filter the wider collection without hiding the featured case studies. */}
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter more projects">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`min-h-11 cursor-pointer rounded-control px-5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus ${
                activeFilter === filter
                  ? "bg-white text-black"
                  : "bg-white/5 text-foreground/70 hover:bg-white/10 hover:text-foreground"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm text-foreground/50" role="status">{filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"} in this collection</p>
        <Motion.div
          layout={!reduceMotion}
          className="secondary-projects mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredProjects.length === 0 && <p className="py-8 text-sm text-foreground/60">No projects in this collection match this filter.</p>}
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <Motion.div
                key={project.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
              >
                <ProjectCard {...project} />
              </Motion.div>
            ))}
          </AnimatePresence>
        </Motion.div>
      </div>
    </section>
  );
};

export default Projects;
