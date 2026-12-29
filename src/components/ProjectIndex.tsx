"use client";

import { useState } from "react";
import { archiveProjects, type ProjectKind } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

const filters = [
  ["all", "All"],
  ["software", "Software"],
  ["design", "UI/UX design"],
] as const;

export function ProjectIndex() {
  const [filter, setFilter] = useState<ProjectKind | "all">("all");
  const visible = archiveProjects.filter(
    (project) => filter === "all" || project.kind === filter,
  );
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
        <span role="status">{visible.length} projects</span>
      </div>
      {visible.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </>
  );
}
