import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useDocumentMeta } from "@/hooks/use-portfolio";

export default function NotFound() {
  useDocumentMeta({ title: "Page not found | Mujahid Ali", description: "The page you are looking for does not exist." });
  return (
    <section className="relative flex min-h-[80vh] items-center pt-24">
      <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 -z-10" />
      <div className="container text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Error 404</p>
        <h1 className="display mt-5 text-5xl sm:text-7xl">
          Page <span className="serif-accent">not found</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted-foreground">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link href="/" className="btn-primary mt-9">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
      </div>
    </section>
  );
}
