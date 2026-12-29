import { WorkHeader } from "@/components/WorkHeader";
import { ProjectIndex } from "@/components/ProjectIndex";
export const metadata = {
  title: "All projects",
  description: "Bati Jano’s software projects and UI/UX concepts.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <div className="work-shell">
      <WorkHeader />
      <main id="main" className="archive">
        <h1>
          All projects<span>.</span>
        </h1>
        <ProjectIndex />
      </main>
    </div>
  );
}
