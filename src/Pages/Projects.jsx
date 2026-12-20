import { useState } from "react";
import { featuredProjects, otherProjects } from "../data/projects";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import FeaturedProject from "../components/FeaturedProject";
import SelectionIndicator from "../components/SelectionIndicator";
import MasonryProjects from "../components/MasonryProjects";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");


  const filters = ["All", "Full-Stack", "Front-End", "Completed", "Pending"];

  const filteredProjects = otherProjects.filter((project) =>
    activeFilter === "All" || project.category === activeFilter || project.status === activeFilter
  );

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="relative scroll-mt-20 overflow-hidden py-16 sm:py-20"
    >
      <div className="absolute inset-0 bg-background/80" />


      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading label="Selected work" title="Practical problems. Working products.">A closer look at the products I build, the people they serve and the thinking behind them.</SectionHeading>

        <div className="featured-grid">{featuredProjects.map(project => <FeaturedProject key={project.id} project={project} />)}</div>

        <div className="mt-20 border-t border-border pt-12">
          <h3 className="text-2xl font-semibold tracking-tight text-foreground">More from the workbench</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">A wider collection of applications and websites. Pending projects are still in development; their screenshots show work in progress.</p>
        </div>
        {/* Filter the wider collection without hiding the featured case studies. */}
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter more projects">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`selection-option min-h-11 cursor-pointer rounded-control px-5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus ${
                activeFilter === filter
                  ? "text-on-accent"
                  : "bg-surface text-muted hover:bg-elevated hover:text-foreground"
              }`}
            >
              {activeFilter === filter && <SelectionIndicator id="project-filter" />}<span>{filter}</span>
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm text-muted" role="status">{filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"} in this collection</p>
        <MasonryProjects items={filteredProjects} renderItem={project => <ProjectCard {...project} />} />
      </div>
    </section>
  );
};

export default Projects;
