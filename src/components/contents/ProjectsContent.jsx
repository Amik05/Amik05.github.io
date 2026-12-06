import { FolderGit2, ArrowUpRight } from "lucide-react";
import { Section, LinkButton } from "./Section";

const ProjectsContent = () => {
  return (
    <Section
      img="/apple.webp"
      alt="apple"
      title="projects"
    >
      <LinkButton href="https://github.com/Amik05" external>
        <FolderGit2 size={16} />
        github.com/Amik05
        <ArrowUpRight size={16} />
      </LinkButton>
    </Section>
  );
};

export default ProjectsContent;
