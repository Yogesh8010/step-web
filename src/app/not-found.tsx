import Link from "next/link";
import Header from "@/components/Header";
import { ArrowRight, Briefcase, Home, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-[80vh] pt-32 pb-20 px-4 sm:px-6 bg-bg-main flex items-center justify-center transition-colors">
        <div className="max-w-lg w-full text-center space-y-6 bg-bg-card border border-border-main rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="w-16 h-16 rounded-2xl bg-brand-accent/10 border border-brand-accent/25 text-brand-accent flex items-center justify-center mx-auto">
            <SearchX size={32} />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              404 — Page Not Found
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-text-heading font-heading">
              We couldn&apos;t find that page
            </h1>
            <p className="text-sm text-text-body leading-relaxed">
              The link may be outdated or moved. Explore verified job openings or head back to our main platform.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/jobs"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-accent hover:bg-brand-accent-hover text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Briefcase size={16} />
              <span>Browse Jobs</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-bg-main hover:bg-border-main border border-border-main text-text-heading font-semibold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <Home size={16} />
              <span>Go Home</span>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
