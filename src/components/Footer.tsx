"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin, Phone, Star, ShieldCheck, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

function LinkedinIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "submitting" | "subscribed">("idle");

  const handleHomeClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed) return;

    setNewsletterStatus("submitting");
    try {
      const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;
      if (GOOGLE_SCRIPT_URL) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({
            type: "newsletter",
            email: trimmed,
            source: "footer_newsletter",
          }),
        }).catch(() => {});
      }
    } finally {
      setNewsletterStatus("subscribed");
      setNewsletterEmail("");
    }
  };

  return (
    <footer className="border-t border-border-main bg-bg-card pt-16 pb-28 md:pb-8 px-6 mt-20 relative z-10 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
        {/* Brand & Newsletter */}
        <div className="lg:col-span-2 space-y-6">
          <Link 
            href="/" 
            onClick={handleHomeClick}
            className="flex items-center group cursor-pointer"
            title="Step-Up Career Home"
          >
            <Image 
              src="/logo.png" 
              alt="Step-Up Career Logo" 
              width={762} 
              height={372} 
              className="h-14 sm:h-16 w-auto object-contain group-hover:scale-105 transition-transform dark:brightness-110"
            />
          </Link>
          <p className="text-text-body text-sm leading-relaxed max-w-sm">
            AI Data Operations, Workforce &amp; Talent Solutions. Connecting data pipelines and high-velocity talent across India.
          </p>
          
          {/* Newsletter */}
          <div className="space-y-3">
            <h4 className="text-text-heading font-semibold text-sm">Subscribe to our Newsletter</h4>
            {newsletterStatus === "subscribed" ? (
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold max-w-sm">
                <CheckCircle2 size={15} className="shrink-0" />
                <span>Subscribed! We&apos;ll share hiring &amp; AI data updates with you.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-sm">
                <input 
                  type="email" 
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your work email" 
                  className="w-full px-4 py-2.5 rounded-lg text-sm glass-input focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
                <button 
                  type="submit" 
                  disabled={newsletterStatus === "submitting"}
                  className="px-4 py-2.5 bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold text-sm rounded-lg transition-colors whitespace-nowrap disabled:opacity-60 cursor-pointer"
                >
                  {newsletterStatus === "submitting" ? "Saving..." : "Subscribe"}
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Info */}
          <div className="space-y-2 pt-2 text-xs text-text-body">
            <div className="flex items-center gap-2">
              <Mail size={14} className="text-brand-accent shrink-0" />
              <span>Clients &amp; Business: </span>
              <a href="mailto:connect@stepup-career.in" className="font-semibold text-text-heading hover:text-brand-accent transition-colors">
                connect@stepup-career.in
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={14} className="text-brand-accent shrink-0" />
              <span>Careers &amp; HR: </span>
              <a href="mailto:hr@stepup-career.in" className="font-semibold text-text-heading hover:text-brand-accent transition-colors">
                hr@stepup-career.in
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-brand-accent shrink-0" />
              <a href="tel:+917697334430" className="font-semibold text-text-heading hover:text-brand-accent transition-colors">
                +91 76973 34430
              </a>
              <span className="text-text-body/60">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} className="text-brand-accent" /> Jabalpur, M.P.
              </span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-text-heading font-bold text-sm mb-6 tracking-wider uppercase">Quick Links</h4>
          <ul className="space-y-3 text-sm text-text-body">
            <li><Link href="/" onClick={handleHomeClick} className="hover:text-brand-accent transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-brand-accent transition-colors">About Us</Link></li>
            <li><Link href="/crm" className="hover:text-brand-accent transition-colors font-semibold text-indigo-500">Recruitment OS (CRM)</Link></li>
            <li><Link href="/ai-data" className="hover:text-brand-accent transition-colors">AI Data Operations</Link></li>
            <li><Link href="/services" className="hover:text-brand-accent transition-colors">Workforce Solutions</Link></li>
            <li><Link href="/jobs" className="hover:text-brand-accent transition-colors">Find Jobs</Link></li>
            <li><a href="https://crm.stepup-career.in" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors text-indigo-400 font-medium">CRM Portal Login &rarr;</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-text-heading font-bold text-sm mb-6 tracking-wider uppercase">Key Capabilities</h4>
          <ul className="space-y-3 text-sm text-text-body">
            <li><Link href="/ai-data#annotation-labelling" className="hover:text-brand-accent transition-colors">Data Annotation &amp; QA</Link></li>
            <li><Link href="/ai-data#data-collection" className="hover:text-brand-accent transition-colors">Multimodal Data Collection</Link></li>
            <li><Link href="/services#ems-electronics" className="hover:text-brand-accent transition-colors">EMS &amp; Electronics Staffing</Link></li>
            <li><Link href="/services#manufacturing-engineering" className="hover:text-brand-accent transition-colors">Manufacturing Staffing</Link></li>
            <li><Link href="/services#it-recruitment" className="hover:text-brand-accent transition-colors">IT &amp; Software Recruitment</Link></li>
            <li><Link href="/services#bulk-hiring" className="hover:text-brand-accent transition-colors">Bulk Staffing Drives</Link></li>
          </ul>
        </div>

        {/* Trust & Legal */}
        <div className="space-y-6">
          <div>
            <h4 className="text-text-heading font-bold text-sm mb-4 tracking-wider uppercase">Trust Badges</h4>
            <div className="space-y-3">
              {/* Google Rating Badge with Direct Maps Review Link */}
              <a 
                href="https://maps.app.goo.gl/83WeGccke8hHNxMH9" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-bg-main hover:bg-border-main p-3 rounded-xl border border-border-main w-fit transition-colors group"
                title="View Step-Up Career Google Reviews"
              >
                <div className="flex text-yellow-400">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </div>
                <span className="text-xs font-bold text-text-heading group-hover:text-brand-accent transition-colors">
                  4.9 Google Reviews
                </span>
              </a>
              
              {/* MSME Registered Badge */}
              <div className="flex items-center gap-2 bg-bg-main p-3 rounded-xl border border-border-main w-fit">
                <ShieldCheck size={16} className="text-brand-accent" />
                <div className="leading-none">
                  <p className="text-[10px] font-bold text-text-heading uppercase tracking-wider">MSME Registered</p>
                  <p className="text-[9px] text-text-body">Govt. of India Certified</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-text-heading font-bold text-sm mb-3 tracking-wider uppercase">Legal</h4>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-body">
              <li><Link href="/privacy" className="hover:text-brand-accent transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-brand-accent transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-border-main flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-text-body text-xs">
          &copy; {new Date().getFullYear()} Step-Up Career. All rights reserved. Headquartered in Jabalpur, M.P, India.
        </p>
        
        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <a 
            href="https://www.linkedin.com/company/stepupcareer/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-text-body hover:text-brand-accent p-2 transition-colors border border-border-main rounded-lg bg-bg-main"
            title="LinkedIn"
          >
            <LinkedinIcon size={16} />
          </a>
          <a 
            href="https://www.instagram.com/step_upcareer/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-text-body hover:text-brand-accent p-2 transition-colors border border-border-main rounded-lg bg-bg-main"
            title="Instagram"
          >
            <InstagramIcon size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
