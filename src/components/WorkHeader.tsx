import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function WorkHeader({
  destination = "/#projects",
  label = "Back to portfolio",
}: {
  destination?: string;
  label?: string;
}) {
  return (
    <header className="work-header">
      <Link href="/" className="wordmark">
        Bati Jano<span>.</span>
      </Link>
      <Link href={destination} className="back">
        <ArrowLeft size={16} />
        {label}
      </Link>
      <ThemeToggle />
    </header>
  );
}
