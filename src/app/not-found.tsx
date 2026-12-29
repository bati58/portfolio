import Link from "next/link";
import { WorkHeader } from "@/components/WorkHeader";

export default function Missing() {
  return (
    <div className="work-shell">
      <WorkHeader />
      <main id="main" className="archive">
        <p className="when">404</p>
        <h1>
          Page not found<span>.</span>
        </h1>
        <Link className="inline-link" href="/projects">
          Browse all projects →
        </Link>
      </main>
    </div>
  );
}
