import Image from "next/image";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { social } from "@/lib/profile";
import { Navbar } from "./Navbar";

const icons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Telegram: Send,
  Email: Mail,
};

export function Identity() {
  return (
    <header className="identity">
      <div className="nameplate">
        <div className="portrait">
          <Image
            src="/profile.png"
            alt="Bati Jano"
            width="110"
            height="110"
            priority
            sizes="180px"
          />
        </div>
        <h1>
          Bati Jano<span>.</span>
        </h1>
        <p className="role">Full-stack Developer &amp; UI/UX Designer</p>
        <p className="location">
          <MapPin size={16} aria-hidden />
          Adama, Ethiopia
        </p>
      </div>
      <Navbar />
      <div className="personal-links">
        <div className="profiles">
          {(Object.keys(social) as (keyof typeof social)[]).map((label) => {
            const Icon = icons[label];
            return (
              <a
                href={social[label]}
                target={label === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                key={label}
                aria-label={label}
                title={label}
              >
                <Icon size={21} />
              </a>
            );
          })}
        </div>
        <a
          className="resume-link"
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Résumé <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}
