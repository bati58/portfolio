import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Github, Figma } from "lucide-react";
import { notFound } from "next/navigation";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Tags } from "@/components/ProjectCard";
import { WorkHeader } from "@/components/WorkHeader";
import { archiveProjects, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const { title, description, cover } = project;
  return {
    title,
    description,
    alternates: { canonical: "/projects/" + slug },
    openGraph: { title, description, images: [cover], type: "article" },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = archiveProjects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = archiveProjects[index];
  const next = archiveProjects[(index + 1) % archiveProjects.length];
  const design = project.kind === "design";

  return (
    <div className="work-shell">
      <WorkHeader destination="/projects" label="All projects" />
      <main className="detail" id="main">
        <p className="kicker">
          {design
            ? "UI/UX concept"
            : project.slug === "youtube"
              ? "Frontend development"
              : "Full-stack development"}
        </p>
        <h1>{project.title}</h1>
        <p className="detail-intro">{project.description}</p>
        <Tags items={project.technologies} />
        {(project.live || project.figma || project.github) && (
          <div className="links">
            {project.live && (
              <a
                className="button button-primary"
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                {design ? "Try prototype" : "View live site"}{" "}
                <ArrowUpRight size={16} />
              </a>
            )}
            {project.figma && (
              <a
                className="button"
                href={project.figma}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Figma size={16} /> Figma file
              </a>
            )}
            {project.github && (
              <a
                className="button"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} /> GitHub
              </a>
            )}
          </div>
        )}
        <ProjectGallery
          images={project.gallery}
          mobile={slug === "selam-beauty"}
        />
        <section className="notes">
          <h2>{design ? "Design decisions" : "How it works"}</h2>
          <ul>
            {project.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <footer className="case-footer">
          <Link href={design ? "/#designs" : "/#projects"}>Back to work</Link>
          <Link className="next-case" href={"/projects/" + next.slug}>
            <span>
              <small>Next project</small>
              {next.title}
            </span>
            <ArrowRight size={21} />
          </Link>
        </footer>
      </main>
    </div>
  );
}
