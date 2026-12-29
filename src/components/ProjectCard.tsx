import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import type { PortfolioProject } from "@/lib/projects";

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Preview({
  project,
  feature,
}: {
  project: PortfolioProject;
  feature: boolean;
}) {
  const { cover, slug } = project;
  return (
    <div className={"project-art art-" + slug} aria-hidden="true">
      <div className="screen">
        <Image
          src={cover}
          alt=""
          fill
          priority={feature}
          sizes={
            feature
              ? "(max-width: 680px) 86vw, (max-width: 1050px) 68vw, 820px"
              : "(max-width: 580px) 90vw, 360px"
          }
        />
      </div>
      {slug === "selam-beauty" && (
        <div className="screen second">
          <Image src="/selam-beauty/home.png" alt="" fill sizes="110px" />
        </div>
      )}
    </div>
  );
}

export function ProjectCard({
  project,
  feature = false,
}: {
  project: PortfolioProject;
  feature?: boolean;
}) {
  const url = "/projects/" + project.slug;
  return (
    <article className={"project " + (feature ? "featured" : "compact")}>
      <Preview project={project} feature={feature} />
      <div className="project-copy">
        <h3>
          <Link href={url}>
            {project.title}
            <ArrowUpRight size={feature ? 23 : 18} aria-hidden />
          </Link>
        </h3>
        <p>{project.description}</p>
        <Tags items={project.technologies.slice(0, feature ? 5 : 3)} />
        {feature && (
          <div className="project-actions">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={15} /> Live site
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={15} /> Source code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
