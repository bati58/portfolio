import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Braces, Code2, Database, GitBranch, Layers3, Palette, Server, Sparkles, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { designProjects, softwareProjects } from "@/lib/projects";

const skillGroups: { number: string; label: string; title: string; icon: LucideIcon; skills: { name: string; icon: string }[] }[] = [
  { number: "01", label: "CODE", title: "Programming Languages", icon: Braces, skills: [{ name: "JavaScript", icon: "/icons/javascript.svg" }, { name: "TypeScript", icon: "/icons/typescript.svg" }, { name: "Python", icon: "/icons/python.svg" }, { name: "HTML5", icon: "/icons/html5.svg" }, { name: "CSS3", icon: "/icons/css.svg" }] },
  { number: "02", label: "INTERFACE", title: "Frontend Development", icon: Layers3, skills: [{ name: "React", icon: "/icons/react.svg" }, { name: "Next.js", icon: "/icons/nextdotjs.svg" }, { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg" }] },
  { number: "03", label: "SYSTEMS", title: "Backend Development", icon: Server, skills: [{ name: "Node.js", icon: "/icons/nodedotjs.svg" }, { name: "REST APIs", icon: "/icons/swagger.svg" }] },
  { number: "04", label: "DATA", title: "Databases", icon: Database, skills: [{ name: "MongoDB", icon: "/icons/mongodb.svg" }, { name: "PostgreSQL", icon: "/icons/postgresql.svg" }, { name: "Prisma", icon: "/icons/prisma.svg" }] },
  { number: "05", label: "VISUALS", title: "UI/UX Design", icon: Palette, skills: [{ name: "Figma", icon: "/icons/figma.svg" }, { name: "Wireframing", icon: "/icons/figma.svg" }] },
  { number: "06", label: "WORKFLOW", title: "Tools & Platforms", icon: Wrench, skills: [{ name: "Git", icon: "/icons/git.svg" }, { name: "GitHub", icon: "/icons/github.svg" }, { name: "VS Code", icon: "/icons/vscode.svg" }] },
];
const services = [{ icon: Code2, title: "Responsive applications", text: "Building modern web applications that work clearly and reliably across devices." }, { icon: Server, title: "Backend APIs", text: "Designing RESTful APIs, server logic, and reliable data flows." }, { icon: Database, title: "Data handling", text: "Working with database models and maintainable application data." }, { icon: GitBranch, title: "Git collaboration", text: "Collaborating efficiently and managing projects with Git and GitHub." }, { icon: Sparkles, title: "Continuous growth", text: "Advancing my full-stack development skills through hands-on projects and new technologies." }, { icon: Layers3, title: "UI/UX design", text: "Creating wireframes and user-focused interfaces in Figma while refining my design practice." }];

export default function Home() {
  return <main>
<section className="hero section" id="home">
<ScrollReveal className="container hero-grid">
<div>
<p className="eyebrow">FULL-STACK DEVELOPMENT · UI/UX DESIGN</p>
<h1>Building practical products with <em>thoughtful UX.</em>
</h1>
<p className="hero-copy">I’m Bati Jano, a Computer Science and Engineering student, full-stack developer, and UI/UX designer creating clean, responsive, and user-focused digital experiences.</p>
<div className="button-row">
<Link className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17} />
</Link>
<a className="button button-ghost" href="/resume.pdf" download>Download resume <ArrowUpRight size={17} />
</a>
</div>
<div className="hero-links">
<a href="https://github.com/bati58" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} />
</a>
<a href="https://linkedin.com/in/bati-jano" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} />
</a>
<a href="https://t.me/CMY_TR" target="_blank" rel="noopener noreferrer">Telegram <ArrowUpRight size={14} />
</a>
</div>
</div>
<div className="hero-visual">
  <div className="hero-frame">
    <Image
      src="/profile.png"
      alt="Bati Jano"
      width={768}
      height={1035}
      priority
      quality={90}
      sizes="(max-width: 800px) 140px, (max-width: 1080px) 27vw, 291px"
    />
  </div>
</div>
</ScrollReveal>
</section>
<section className="section intro-section" id="about">
<ScrollReveal className="container split">
<div className="section-heading">
<p className="eyebrow">01 / ABOUT</p>
<h2>A curious builder, grounded in the details.</h2>
</div>
<div>
<p className="lead">I am a full-stack developer and UI/UX designer who continues to advance my skills by turning ideas into clean, practical, and user-focused digital products.</p>
<p>I am strengthening my expertise through personal and academic projects with JavaScript, React, Node.js, PostgreSQL and MongoDB. I’m eager to contribute to teams that value continuous growth, technical quality, and user-centered design.</p>
<div className="mini-cards">
<div>
<strong>Frontend development</strong>
<span>Building responsive interfaces and refining intuitive interaction patterns.</span>
</div>
<div>
<strong>Backend development</strong>
<span>Designing APIs and data layers with clarity and maintainability in mind.</span>
</div>
</div>
</div>
</ScrollReveal>
</section>
<section className="section" id="skills">
<ScrollReveal className="container">
<div className="section-heading narrow">
<p className="eyebrow">02 / TOOLKIT</p>
<h2>Tools I use to design, build, and keep advancing.</h2>
</div>
<div className="skills-grid">{skillGroups.map(({ number, label, title, icon: GroupIcon, skills }) => <article className="skill-group" key={title}>
<div className="skill-group-label">
<span>{number} / {label}</span>
<GroupIcon size={16} />
</div>
<h3>{title}</h3>
<div className="skill-items">{skills.map(({ name, icon: skillIcon }) => <span className="skill-item" key={name}>
<Image src={skillIcon} alt="" width={18} height={18} />{name}</span>)}</div>
</article>)}</div>
</ScrollReveal>
</section>
<section className="section" id="projects">
<ScrollReveal className="container">
<div className="section-heading narrow">
<p className="eyebrow">03 / SELECTED WORK</p>
<h2>Projects built through practice.</h2>
<p>Real projects across frontend craft, backend logic, and full-stack product work.</p>
</div>
<div className="project-grid">{softwareProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
</ScrollReveal>
</section>
<section className="section" id="designs">
<ScrollReveal className="container">
<div className="section-heading narrow">
<p className="eyebrow">04 / UI/UX GALLERY</p>
<h2>Designing for clarity and confidence.</h2>
<p>UI/UX concepts exploring booking flows, service discovery, and trust-building interfaces.</p>
</div>
<div className="project-grid">{designProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
</ScrollReveal>
</section>
<section className="section services-section" id="services">
<ScrollReveal className="container">
<div className="section-heading narrow">
<p className="eyebrow">05 / AREAS OF EXPERTISE</p>
<h2>What I’m building and advancing next.</h2>
</div>
<div className="services-grid">{services.map(({ icon: Icon, title, text }) => <article className="service-card" key={title}>
<Icon size={21} />
<h3>{title}</h3>
<p>{text}</p>
</article>)}</div>
</ScrollReveal>
</section>
<section className="section contact-section" id="contact">
<ScrollReveal className="container contact-grid">
<div>
<p className="eyebrow">06 / CONTACT</p>
<h2>Have an idea worth exploring?</h2>
<p className="lead">I’m open to internships, professional opportunities, and collaborative projects where I can contribute and continue advancing my skills.</p>
<div className="contact-details">
<a href="mailto:batidev01@gmail.com">batidev01@gmail.com</a>
<span>Adama, Ethiopia</span>
</div>
<div className="hero-links">
<a href="https://www.linkedin.com/in/bati-jano" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} />
</a>
<a href="https://t.me/CMY_TR" target="_blank" rel="noopener noreferrer">Telegram <ArrowUpRight size={14} />
</a>
</div>
</div>
<ContactForm />
</ScrollReveal>
</section>
<footer className="footer">
<ScrollReveal className="container footer-inner">
<span>© {new Date().getFullYear()} Bati Jano</span>
<span>Building in public and continuously advancing.</span>
<a href="#home">Back to top ↑</a>
</ScrollReveal>
</footer>
</main>;
}
