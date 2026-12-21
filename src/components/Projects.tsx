import { useCallback, useState } from "react";
import { projects, type Project } from "../data/portfolio";
import { FeaturedProjectCard, ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const featured = projects.find((project) => project.id === "maritime") ?? projects[0];
  const rest = projects.filter((project) => project.id !== featured.id);

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={
        <>
          Selected <span className="text-gradient">builds.</span>
        </>
      }
      description="Four end-to-end systems — open any case study for the approach, real metrics, and engineering decisions behind it."
    >
      <Reveal>
        <FeaturedProjectCard project={featured} onOpen={setSelected} />
      </Reveal>

      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((project, index) => (
          <Reveal key={project.id} delay={index * 90} className="h-full">
            <ProjectCard project={project} onOpen={setSelected} />
          </Reveal>
        ))}
      </div>

      {selected ? <ProjectModal project={selected} onClose={closeModal} /> : null}
    </Section>
  );
}
