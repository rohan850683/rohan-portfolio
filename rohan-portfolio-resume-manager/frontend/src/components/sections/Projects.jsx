import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "../ui/ProjectCard";
import { usePortfolio } from "../../context/PortfolioContext";

const Projects = () => {
  const { content } = usePortfolio();
  const featuredProject = content.projects.featured;
  const otherProjects = content.projects.others || [];

  return (
    <section id="projects" className="py-24 px-5 md:px-8">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        flag="projects"
        title="Featured Project"
        description="A closer look at the application that anchors my portfolio."
      />

      <ProjectCard project={featuredProject} featured />

      {otherProjects.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {otherProjects.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>
      )}
    </div>
    </section>
  );
};

export default Projects;
