import {
  ArrowUp,
  ArrowUpRight,
  Award,
  Download,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";
import { Identity } from "@/components/Identity";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ContactForm } from "@/components/ContactForm";
import { CopyAddress } from "@/components/CopyAddress";
import { ProjectCard } from "@/components/ProjectCard";
import { designProjects, projects, featuredProjects } from "@/lib/projects";
import { certificates, skills } from "@/lib/profile";

export const metadata = { alternates: { canonical: "/" } };

function Heading({
  children,
  action,
}: {
  children: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <h2>{children}</h2>
      <span className="hairline" />
      {action}
    </div>
  );
}

export default function Home() {
  return (
    <div className="home shell" id="home">
      <Identity />
      <main id="main" className="content">
        <section id="about">
          <Heading
            action={
              <div className="wide-theme">
                <ThemeToggle />
              </div>
            }
          >
            About me
          </Heading>
          <p>
            I’m Bati, a Computer Science and Engineering student at{" "}
            <strong>Adama Science and Technology University</strong>.
          </p>
          <p>
            I am strengthening my expertise through personal and academic
            projects with <strong>JavaScript</strong>, <strong>React</strong>,{" "}
            <strong>Node.js</strong>, <strong>PostgreSQL</strong> and{" "}
            <strong>MongoDB</strong>. I’m eager to contribute to teams that
            value continuous growth, technical quality, and user-centered design.
          </p>
          <a className="availability" href="#contact">
            <span />
            Open to internships and collaborations
            <ArrowUpRight size={15} />
          </a>
        </section>

        <section id="projects">
          <Heading
            action={
              <Link className="archive-link" href="/projects">
                All projects <span>{projects.length}</span>
                <ArrowUpRight size={16} />
              </Link>
            }
          >
            Selected work
          </Heading>
          {featuredProjects.map((project, index) => (
            <ProjectCard
              project={project}
              key={project.slug}
              feature={index === 0}
            />
          ))}
          <Link className="inline-link" href="/projects">
            Explore all projects <ArrowUpRight size={17} />
          </Link>
        </section>

        <section id="designs">
          <Heading>UI/UX design</Heading>
          {designProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </section>

        <section id="skills">
          <Heading>Technical skills</Heading>
          <dl className="skills">
            {skills.map(([label, names]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{names}</dd>
              </div>
            ))}
          </dl>
          <div id="services" className="services">
            <h3>What I can help with</h3>
            <p>
              I design booking flows and dashboards in Figma, build responsive
              web apps, and connect them to REST APIs and databases. I use Git
              and GitHub to review changes with teammates.
            </p>
          </div>
        </section>

        <section id="education">
          <Heading>Education</Heading>
          <div className="education">
            <GraduationCap size={25} aria-hidden />
            <div>
              <p className="when">Oct 2023 – Jun 2027 (expected)</p>
              <h3>BSc in Computer Science and Engineering</h3>
              <p>Adama Science and Technology University</p>
            </div>
          </div>
          <a
            className="inline-link"
            href="/resume.pdf"
            download="Bati-Jano-Resume.pdf"
          >
            <Download size={16} /> Download résumé <span>PDF</span>
          </a>
        </section>

        <section id="certificates">
          <Heading>Certificates</Heading>
          <ul className="certificates">
            {certificates.map(({ title, issuer, credentialId, url }) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  <Award size={23} aria-hidden />
                  <div>
                    <h3>{title}</h3>
                    <p>{issuer}</p>
                    {credentialId && <small>Credential ID {credentialId}</small>}
                  </div>
                  <ArrowUpRight size={19} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact">
          <Heading>Get in touch</Heading>
          <p>
            Have a project in mind or an internship opening? I’d love to hear
            what you’re working on and how I could contribute.
          </p>
          <CopyAddress />
          <ContactForm directEmail={!process.env.DATABASE_URL} />
        </section>
      </main>
      <footer>
        <span>© {new Date().getFullYear()} Bati Jano</span>
        <a href="#home">
          Back to top <ArrowUp size={15} />
        </a>
      </footer>
    </div>
  );
}
