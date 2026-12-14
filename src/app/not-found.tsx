import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = { title: "Page not found | Vikas Shrivastav" };

export default function NotFound() {
  return (
    <section className="wrap section missing">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <Link href="/#projects" className="button solid"><ArrowLeft /> Back to selected work</Link>
    </section>
  );
}
