import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="wrap study">
      <Link prefetch={false} href="/#projects" className="inline-link"><ArrowLeft /> All projects</Link>
      {children}
      <div className="study-end actions">
        <Link prefetch={false} href="/#projects" className="button secondary"><ArrowLeft /> More projects</Link>
        <Link prefetch={false} href="/#contact" className="button solid"><Mail /> Discuss this project</Link>
      </div>
    </div>
  );
}
