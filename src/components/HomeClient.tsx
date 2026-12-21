"use client";

import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, Star, TrendingUp, Users, CheckCircle, Search, 
  MapPin, Briefcase, Award, Shield, Timer, Globe, Heart, Share2,
  Calendar, Layers, Sparkles, Database, BadgeCheck, Clock, IndianRupee,
  Cpu, Factory, BookOpen, Monitor, ShieldCheck, Zap, Activity,
  Sliders, FileCheck, CheckCircle2, ChevronRight, BarChart3,
  Network, Eye, RefreshCw, Send, Building2, PhoneCall, X, ExternalLink
} from "lucide-react";
import { useState, useEffect } from "react";
import { Job } from "@/lib/getJobs";

// Hook to animate counting up numbers when in view, then keep slowly ticking
function Counter({ value, duration = 1.5, live = false }: { value: string; duration?: number; live?: boolean }) {
  const numericValue = parseInt(value.replace(/\D/g, ""), 10);
  const suffix = value.replace(/\d/g, "");
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = numericValue;
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.abs(Math.floor(totalMiliseconds / end));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) {
        clearInterval(timer);
        if (live) {
          let liveCount = end;
          const liveTimer = setInterval(() => {
            liveCount += 1;
            setCount(liveCount);
          }, 4500);
          return () => clearInterval(liveTimer);
        }
      }
    }, Math.max(incrementTime, 16));

    return () => clearInterval(timer);
  }, [numericValue, duration, live]);

  return <span>{count}{suffix}</span>;
}

interface CardModalData {
  title: string;
  badge: string;
  subtitle?: string;
  iconText?: string;
  desc: string;
  points: string[];
  metricLabel?: string;
  metricValue?: string;
  primaryActionText: string;
  primaryActionUrl: string;
  secondaryActionText?: string;
  secondaryActionUrl?: string;
}

export default function HomeClient({ featuredJobs }: { featuredJobs: Job[] }) {
  const [savedJobs, setSavedJobs] = useState<Record<string, boolean>>({});
  const [heroTab, setHeroTab] = useState<"ai-data" | "workforce">("ai-data");
  const [activePipelineStep, setActivePipelineStep] = useState(0);
  const [selectedPillar, setSelectedPillar] = useState<"all" | "ai-data" | "workforce">("all");
  const [activeModalCard, setActiveModalCard] = useState<CardModalData | null>(null);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (activeModalCard) {
      const orig = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = orig;
      };
    }
  }, [activeModalCard]);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalCard(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Project Configurator state
  const [configVisitorType, setConfigVisitorType] = useState<"employer" | "candidate">("employer");
  const [configCompanyName, setConfigCompanyName] = useState("");
  const [configEmployerConfirmed, setConfigEmployerConfirmed] = useState(false);
  const [configService, setConfigService] = useState<"ai-data" | "recruitment">("ai-data");
  const [configSubtype, setConfigSubtype] = useState("Data Annotation & Labelling");
  const [configVolume, setConfigVolume] = useState("Pilot (<10k units / 1-5 roles)");
  const [configTimeline, setConfigTimeline] = useState("Immediate (Within 1-2 weeks)");

  const toggleSaveJob = (id: string) => {
    setSavedJobs(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const shareJob = (job: Job) => {
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({
        title: `${job.title} at ${job.company}`,
        text: `Check out this opening for ${job.title} at ${job.company} on Step-Up Career:`,
        url: `${window.location.origin}/jobs`,
      }).catch(() => {});
    } else if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(`${window.location.origin}/jobs`);
      alert("Job link copied to clipboard!");
    }
  };

  // Auto-cycle through the pipeline demo steps in AI Data mode
  useEffect(() => {
    if (heroTab !== "ai-data") return;
    const interval = setInterval(() => {
      setActivePipelineStep(prev => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroTab]);

  const pipelineSteps = [
    {
      title: "1. Data Ingestion",
      tag: "Raw Inputs",
      desc: "Multimodal ingestion of raw images, video clips, sensor feeds, and audio logs according to client-defined sampling rules.",
      telemetry: "Ingest Rate: 12.4k items/batch • Format: JSON, Parquet, Media",
      sampleBadge: "Source: Distributed Mobile & Studio Teams",
      metric: "99.9% Ingestion Integrity"
    },
    {
      title: "2. Precision Annotation",
      tag: "Human-in-the-Loop",
      desc: "Bounding boxes, polygonal segmentation, semantic classification, and keypoint mapping executed by trained annotator cohorts.",
      telemetry: "Label Density: 18 tags/frame • Guidelines: v2.4 Certified",
      sampleBadge: "CV Bounding Boxes & Object Tracking",
      metric: "Sub-pixel Precision Alignment"
    },
    {
      title: "3. Dual-Pass QA Review",
      tag: "Quality Gates",
      desc: "Double-blind consensus reviews and automated rubric validation to identify discrepancies before data is approved.",
      telemetry: "Consensus Threshold: >98% • Error Feedback Loops: Active",
      sampleBadge: "Cross-Verification by Senior Auditors",
      metric: "99.4% Verified Accuracy"
    },
    {
      title: "4. Structured Delivery",
      tag: "Production Ready",
      desc: "Exporting validated, structured training and test datasets into cloud buckets with compliance and audit trails.",
      telemetry: "SLA Delivery: Within 48h • Encrypted Handover",
      sampleBadge: "COCO / YOLO / Custom Schemas",
      metric: "Zero-Latency Client Handover"
    }
  ];

  const aiDataServices = [
    {
      id: "data-collection",
      title: "AI Data Collection",
      tag: "Multimodal",
      desc: "Organizing distributed contributor networks to collect real-world image, video, speech, and structured domain datasets under defined protocols.",
      features: ["Custom capture guidelines", "PAN-India contributor reach", "Consent & privacy compliance"]
    },
    {
      id: "annotation-labelling",
      title: "Data Annotation & Labelling",
      tag: "Computer Vision & NLP",
      desc: "High-precision 2D/3D bounding boxes, polygon masking, text intent classification, and NER tagging executed against project acceptance rubrics.",
      features: ["Polygon & keypoint annotation", "NER & text classification", "Trained domain contributors"]
    },
    {
      id: "data-processing",
      title: "Data Processing & Categorisation",
      tag: "Structuring",
      desc: "Transforming unstructured raw data into clean, normalized, and categorized schemas ready for machine learning pipelines.",
      features: ["Metadata extraction & deduplication", "Taxonomy classification", "Dataset curation & cleansing"]
    },
    {
      id: "quality-validation",
      title: "Quality Review & Validation",
      tag: "Double-Pass QA",
      desc: "Multi-tier human auditing workflows, consensus checks, and discrepancy resolution to guarantee reliable benchmark datasets.",
      features: ["Statistical spot audits", "Inter-annotator agreement metrics", "Real-time error escalation"]
    },
    {
      id: "human-in-the-loop",
      title: "Human-in-the-Loop Operations",
      tag: "Model Evaluation",
      desc: "Deploying human oversight teams for model output ranking, RLHF evaluation tasks, content classification, and edge-case exceptions.",
      features: ["Prompt & response evaluation", "Hallucination checking", "Safety & guideline verification"]
    },
    {
      id: "workforce-mobilization",
      title: "Project Workforce Coordination",
      tag: "Contributor Ops",
      desc: "End-to-end management of distributed project workers: contributor screening, task allocation, progress tracking, and operational SLA reporting.",
      features: ["Rapid cohort mobilization", "Active task distribution", "SLA monitoring & progress dashboards"]
    }
  ];

  const workforceServices = [
    {
      id: "ems-electronics",
      title: "EMS & Electronics Staffing",
      tag: "Hardware Assembly",
      desc: "Specialized hiring for PCB assembly, SMT line operations, embedded hardware, cleanroom technicians, and quality inspectors.",
      features: ["SMT & Line operators", "Cleanroom technicians", "IPC standard compliance"]
    },
    {
      id: "manufacturing-engineering",
      title: "Manufacturing & Heavy Engineering",
      tag: "Plant Operations",
      desc: "Recruitment for production engineering, plant operations, CNC machining, maintenance supervision, and industrial EHS safety.",
      features: ["Plant & shift managers", "CNC & tooling technicians", "Quality & safety leads"]
    },
    {
      id: "it-recruitment",
      title: "IT & Software Recruitment",
      tag: "Engineering Talent",
      desc: "Sourcing verified software engineers, full-stack developers, DevOps leads, QA automation specialists, and tech managers.",
      features: ["Full-Stack & Cloud architects", "QA automation specialists", "48h candidate shortlists"]
    },
    {
      id: "edtech-recruitment",
      title: "EdTech & Education Staffing",
      tag: "Academic & Sales",
      desc: "Sourcing academic counselors, BDA inside sales teams, curriculum architects, and LMS operations specialists.",
      features: ["Inside sales professionals", "Curriculum designers", "High-velocity hiring drives"]
    },
    {
      id: "bulk-hiring",
      title: "Bulk & Volume Recruitment",
      tag: "Rapid Scale",
      desc: "Orchestrating high-velocity recruitment drives, walk-in funnels, and mass onboarding for new facility launches across India.",
      features: ["Turnkey hiring drives", "Pre-screened talent pools", "Strict SLA turnaround"]
    },
    {
      id: "contract-staffing",
      title: "Project-Based Staffing",
      tag: "Agile Teams",
      desc: "Deploying dedicated project teams and flexible operational personnel for defined milestone delivery and seasonal demand.",
      features: ["Milestone-based staffing", "Verified candidate credentials", "Direct account coordination"]
    }
  ];

  const featuredSectors = [
    {
      id: "ems-electronics",
      title: "EMS & Electronics Staffing",
      subtitle: "SMT & Hardware Assembly",
      desc: "PCB assembly, SMT line operations, cleanroom technicians, and embedded hardware engineers.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      tag: "High Growth",
      icon: Cpu,
    },
    {
      id: "manufacturing-engineering",
      title: "Manufacturing & Engineering",
      subtitle: "Plant & Production Ops",
      desc: "Plant managers, CNC supervisors, production engineers, and industrial safety officers.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
      tag: "Core Sector",
      icon: Factory,
    },
    {
      id: "edtech-recruitment",
      title: "EdTech & Education Staffing",
      subtitle: "Academic & Inside Sales",
      desc: "Academic counselors, BDA sales teams, curriculum architects, and LMS platform leads.",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
      tag: "Active Hiring",
      icon: BookOpen,
    },
    {
      id: "it-recruitment",
      title: "IT & Software Staffing",
      subtitle: "Cloud, DevOps & Full Stack",
      desc: "Full-stack developers, QA automation specialists, DevOps leads, and technical directors.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
      tag: "Tech Talent",
      icon: Monitor,
    },
  ];

  const deliverySteps = [
    {
      num: "01",
      title: "Scope & Requirement Discovery",
      subtitle: "Aligning Objectives & Protocols",
      desc: "We analyze your project specifications, data schemas, volume requirements, skill matrices, acceptance thresholds, and turnaround timelines."
    },
    {
      num: "02",
      title: "Workflow & SLA Blueprint",
      subtitle: "Process Engineering",
      desc: "We establish detailed annotation guidelines, contributor briefing rubrics, double-pass QA checkpoints, and escalation procedures."
    },
    {
      num: "03",
      title: "Contributor & Talent Onboarding",
      subtitle: "Mobilizing Cohorts",
      desc: "We recruit, screen, and induct verified contributors or specialist candidates from our PAN-India talent network with NDA compliance."
    },
    {
      num: "04",
      title: "Execution & Dual-Pass QA",
      subtitle: "Precision Operations",
      desc: "Task queues are executed with real-time tracking, rigorous consensus audits, and active discrepancy resolution to ensure top-tier accuracy."
    },
    {
      num: "05",
      title: "Reconciliation & Secure Delivery",
      subtitle: "Production Handover",
      desc: "We reconcile completed milestones, deliver verified data packages or onboarded personnel, and provide comprehensive operational reports."
    }
  ];

  const timelineMilestones = [
    { year: "2025", title: "Step-Up Career Launch", desc: "Officially launched operations with a dedicated recruitment and staffing operations team." },
    { year: "2025", title: "MSME Registered", desc: "Certified by the Ministry of Micro, Small & Medium Enterprises, Govt. of India." },
    { year: "2026", title: "AI Data Operations Launch", desc: "Expanded services into human-powered AI data collection, annotation, and verification pipelines." },
    { year: "2026", title: "30+ Enterprise Partners", desc: "Successfully partnered with clients across manufacturing, EMS, EdTech, and technology sectors." },
    { year: "2026", title: "PAN-India Network", desc: "Expanded candidate and contributor reach across 20+ major metropolitan and industrial hubs." },
  ];

  const buildWhatsappConfiguratorUrl = () => {
    const text = `[Employer/Client Requirement Enquiry]
Hi Step-Up Career, our organization would like to discuss requirements:
- Company / Organization: ${configCompanyName.trim() || "Not specified"}
- Pillar: ${configService === "ai-data" ? "AI Data Operations" : "Talent & Workforce Solutions"}
- Focus Area: ${configSubtype}
- Scope/Hiring Volume: ${configVolume}
- Target Timeline: ${configTimeline}
Please connect with our team to discuss engagement models.`;
    return `https://wa.me/917697334430?text=${encodeURIComponent(text)}`;
  };

  const canSubmitEmployerEnquiry = configCompanyName.trim().length >= 2 && configEmployerConfirmed;

  return (
    <>
      <Header />
      
      {/* Hero Section: Modern AI Operations & Workforce Platform */}
      <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 bg-bg-main overflow-hidden transition-colors">
        {/* Subtle dot matrix grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-40 dark:opacity-15 dark:bg-[radial-gradient(#334155_1px,transparent_1px)]"></div>
        
        {/* Ambient atmospheric glows */}
        <div className="absolute top-1/4 -left-20 w-[450px] h-[450px] bg-brand-accent/15 rounded-full filter blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-10 -right-20 w-[500px] h-[500px] bg-blue-600/10 dark:bg-blue-500/10 rounded-full filter blur-[140px] pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
          {/* Top Live Ticker / Operational Status Bar */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center justify-between mb-8 pb-3 border-b border-border-main/60 text-[11px] text-text-body font-medium gap-2"
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold text-text-heading">Operational Hubs Online</span>
              <span className="hidden sm:inline text-text-body/60">• Active in Bengaluru, Pune, NCR, Mumbai & 20+ Hubs</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden md:inline text-text-body/70">MSME Certified Partner</span>
              <span className="px-2 py-0.5 rounded bg-brand-accent/10 text-brand-accent font-semibold text-[10px] uppercase tracking-wider">
                India-Wide Delivery
              </span>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Bold Value Proposition */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 flex flex-col gap-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-accent/10 w-fit border border-brand-accent/25">
                <Sparkles className="text-brand-accent" size={14} />
                <span className="text-[11px] font-bold text-brand-accent tracking-wider uppercase">
                  AI Data Operations • Workforce Solutions • Talent
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-text-heading leading-[1.08] font-heading break-words">
                Powering AI Data Operations. <br />
                <span className="text-brand-accent">Connecting Talent.</span>
              </h1>
              
              <p className="text-base sm:text-lg text-text-body max-w-xl leading-relaxed">
                Step-Up Career delivers human-in-the-loop data operations, precision annotation, and structured quality workflows for AI teams — alongside specialized workforce recruitment across India.
              </p>
              
              {/* Dual Primary CTAs */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <a 
                  href="#project-configurator"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-accent hover:bg-brand-accent-hover text-white font-bold rounded-xl transition-all shadow-md hover:shadow-brand-accent/20 hover:scale-[1.01] text-sm group"
                >
                  <span>Discuss an AI Data Project</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>

                <Link 
                  href="/services" 
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-bg-card hover:bg-border-main/80 text-text-heading border border-border-main font-bold rounded-xl transition-all text-sm shadow-sm"
                >
                  <span>Explore Workforce Solutions</span>
                </Link>
              </div>

              {/* Quick candidate access pill */}
              <div className="flex items-center gap-3 pt-3 text-xs text-text-body">
                <span className="text-text-body/60">Looking for jobs?</span>
                <Link href="/jobs" className="font-semibold text-brand-accent hover:underline flex items-center gap-1">
                  <span>Browse 100% Free Job Board</span>
                  <ChevronRight size={13} />
                </Link>
              </div>
            </motion.div>
            
            {/* Right Column: Interactive Dual-Pillar Operations Simulator */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-6"
            >
              <div className="rounded-2xl border border-border-main bg-bg-card/90 shadow-2xl backdrop-blur-xl overflow-hidden">
                {/* Simulator Header & Tab Switcher */}
                <div className="px-3.5 sm:px-5 py-3 sm:py-3.5 border-b border-border-main bg-bg-main/60 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/80 shrink-0"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80 shrink-0"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 shrink-0"></div>
                    <span className="text-[11px] sm:text-xs font-mono text-text-body/70 ml-1 font-semibold truncate max-w-[130px] sm:max-w-none">operations_console.sh</span>
                  </div>

                  <div className="flex rounded-lg bg-bg-main p-0.5 sm:p-1 border border-border-main text-[11px] sm:text-xs font-semibold shrink-0">
                    <button 
                      onClick={() => setHeroTab("ai-data")}
                      className={`px-2.5 sm:px-3 py-1 rounded-md transition-all flex items-center gap-1 sm:gap-1.5 ${heroTab === "ai-data" ? "bg-brand-accent text-white shadow-sm" : "text-text-body hover:text-text-heading"}`}
                    >
                      <Database size={12} className="sm:w-[13px] sm:h-[13px]" /> AI Data
                    </button>
                    <button 
                      onClick={() => setHeroTab("workforce")}
                      className={`px-2.5 sm:px-3 py-1 rounded-md transition-all flex items-center gap-1 sm:gap-1.5 ${heroTab === "workforce" ? "bg-brand-accent text-white shadow-sm" : "text-text-body hover:text-text-heading"}`}
                    >
                      <Users size={12} className="sm:w-[13px] sm:h-[13px]" /> Workforce
                    </button>
                  </div>
                </div>

                {/* Simulator Content Area */}
                <div className="p-4 sm:p-6">
                  <AnimatePresence mode="wait">
                    {heroTab === "ai-data" ? (
                      <motion.div 
                        key="ai-data-tab"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4 sm:space-y-6"
                      >
                        {/* Status bar */}
                        <div className="flex flex-wrap sm:flex-nowrap items-start sm:items-center justify-between gap-2 pb-3 border-b border-border-main/60">
                          <div className="min-w-0">
                            <span className="text-[10px] uppercase font-bold text-brand-accent tracking-wider block">Live Workflow Pipeline</span>
                            <h3 className="text-sm sm:text-base font-bold text-text-heading font-heading leading-snug">Human-in-the-Loop Data Lifecycle</h3>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-[11px] sm:text-xs font-bold flex items-center gap-1.5 shrink-0 self-start sm:self-auto">
                            <Activity size={12} className="animate-spin" /> Live Pipeline
                          </span>
                        </div>

                        {/* Interactive Step Navigator */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
                          {pipelineSteps.map((step, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActivePipelineStep(idx)}
                              className={`p-2 sm:p-2.5 rounded-xl border text-left transition-all min-w-0 ${activePipelineStep === idx ? "border-brand-accent bg-brand-accent/10 shadow-sm" : "border-border-main bg-bg-main hover:border-brand-accent/40"}`}
                            >
                              <span className="text-[9px] sm:text-[10px] font-bold text-text-body block">Step 0{idx + 1}</span>
                              <span className="text-[11px] sm:text-xs font-bold text-text-heading block leading-snug break-words">{step.tag}</span>
                            </button>
                          ))}
                        </div>

                        {/* Active Step Visual Canvas */}
                        <div className="p-3.5 sm:p-4 rounded-xl bg-bg-main border border-border-main/80 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="px-2 py-0.5 rounded bg-brand-accent text-white text-[10px] sm:text-[11px] font-bold">
                              {pipelineSteps[activePipelineStep].title}
                            </span>
                            <span className="text-[11px] sm:text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                              {pipelineSteps[activePipelineStep].metric}
                            </span>
                          </div>

                          <p className="text-xs text-text-body leading-relaxed">
                            {pipelineSteps[activePipelineStep].desc}
                          </p>

                          <div className="pt-2.5 border-t border-border-main/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono text-text-body/70">
                            <span className="break-words leading-relaxed">{pipelineSteps[activePipelineStep].telemetry}</span>
                            <span className="self-start sm:self-auto px-2 py-0.5 rounded bg-bg-card border border-border-main text-text-heading font-semibold shrink-0 text-[10px] sm:text-[11px]">
                              {pipelineSteps[activePipelineStep].sampleBadge}
                            </span>
                          </div>
                        </div>

                        {/* Highlights summary */}
                        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-center text-xs">
                          <div className="p-2 sm:p-2.5 rounded-lg bg-bg-main border border-border-main flex flex-col justify-center">
                            <span className="text-[9px] sm:text-[10px] text-text-body block uppercase font-bold">Modality</span>
                            <span className="text-[10px] sm:text-xs font-bold text-text-heading block leading-tight mt-0.5">CV • NLP • Multi</span>
                          </div>
                          <div className="p-2 sm:p-2.5 rounded-lg bg-bg-main border border-border-main flex flex-col justify-center">
                            <span className="text-[9px] sm:text-[10px] text-text-body block uppercase font-bold">Quality Standard</span>
                            <span className="text-[10px] sm:text-xs font-bold text-brand-accent block leading-tight mt-0.5">Double-Pass QA</span>
                          </div>
                          <div className="p-2 sm:p-2.5 rounded-lg bg-bg-main border border-border-main flex flex-col justify-center">
                            <span className="text-[9px] sm:text-[10px] text-text-body block uppercase font-bold">Turnaround</span>
                            <span className="text-[10px] sm:text-xs font-bold text-text-heading block leading-tight mt-0.5">Strict SLA</span>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="workforce-tab"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4 sm:space-y-6"
                      >
                        <div className="flex flex-wrap sm:flex-nowrap items-start sm:items-center justify-between gap-2 pb-3 border-b border-border-main/60">
                          <div className="min-w-0">
                            <span className="text-[10px] uppercase font-bold text-brand-accent tracking-wider block">Enterprise Sourcing Network</span>
                            <h3 className="text-sm sm:text-base font-bold text-text-heading font-heading leading-snug">High-Velocity Workforce Sourcing</h3>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-600 dark:text-blue-400 text-[11px] sm:text-xs font-bold flex items-center gap-1.5 shrink-0 self-start sm:self-auto">
                            <Zap size={12} /> 48h SLA
                          </span>
                        </div>

                        {/* Sourcing Hubs Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                          <div className="p-3 rounded-xl bg-bg-main border border-border-main flex items-start gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-brand-accent flex items-center justify-center shrink-0">
                              <Cpu size={16} />
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-text-heading">EMS & Electronics</h4>
                              <p className="text-[11px] text-text-body">SMT line, PCB assembly, testing</p>
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-bg-main border border-border-main flex items-start gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                              <Factory size={16} />
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-text-heading">Manufacturing</h4>
                              <p className="text-[11px] text-text-body">Plant engineers, CNC & safety</p>
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-bg-main border border-border-main flex items-start gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                              <Monitor size={16} />
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-text-heading">IT & Software</h4>
                              <p className="text-[11px] text-text-body">Developers, DevOps, QA engineers</p>
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-bg-main border border-border-main flex items-start gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                              <BookOpen size={16} />
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-text-heading">EdTech & Corporate</h4>
                              <p className="text-[11px] text-text-body">Inside sales, academic counseling</p>
                            </div>
                          </div>
                        </div>

                        {/* Bottom SLA guarantee box */}
                        <div className="p-3 sm:p-4 rounded-xl bg-bg-main border border-border-main flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                          <div className="flex items-center gap-2">
                            <ShieldCheck className="text-emerald-500 shrink-0" size={18} />
                            <div>
                              <span className="font-bold text-text-heading block">Pre-Screened Candidates Only</span>
                              <span className="text-[11px] text-text-body">Verified credentials & background check</span>
                            </div>
                          </div>
                          <Link 
                            href="/services" 
                            className="text-xs font-bold text-brand-accent hover:underline flex items-center gap-1 self-start sm:self-auto shrink-0"
                          >
                            <span>View Sectors</span> &rarr;
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Dynamic Statistics Strip with Live Ticker */}
      <section className="py-14 bg-bg-card border-y border-border-main transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col gap-1.5 p-4 rounded-xl bg-bg-main/50 border border-border-main/50">
            <span className="text-4xl md:text-5xl font-extrabold text-brand-accent tracking-tight font-heading flex items-center justify-center gap-1">
              <Counter value="500" live={true} />
              <span className="text-2xl">+</span>
            </span>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-text-heading">Candidates Placed</span>
            <span className="text-[11px] text-text-body/70 font-medium">and mobilizing active cohorts every day</span>
          </div>

          <div className="flex flex-col gap-1.5 p-4 rounded-xl bg-bg-main/50 border border-border-main/50">
            <span className="text-4xl md:text-5xl font-extrabold text-brand-accent tracking-tight font-heading flex items-center justify-center gap-1">
              <Counter value="30" />
              <span className="text-2xl">+</span>
            </span>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-text-heading">Clients Served</span>
            <span className="text-[11px] text-text-body/70 font-medium">across manufacturing, electronics, tech & EdTech</span>
          </div>

          <div className="flex flex-col gap-1.5 p-4 rounded-xl bg-bg-main/50 border border-border-main/50">
            <span className="text-4xl md:text-5xl font-extrabold text-brand-accent tracking-tight font-heading flex items-center justify-center gap-1">
              <Counter value="20" />
              <span className="text-2xl">+</span>
            </span>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-text-heading">Sourcing Hubs</span>
            <span className="text-[11px] text-text-body/70 font-medium">PAN-India industrial and metropolitan footprint</span>
          </div>
        </div>
      </section>

      {/* Dual-Pillar Interactive Service Matrix */}
      <section className="py-24 px-4 sm:px-6 bg-bg-main relative z-10 transition-colors">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-semibold mb-3 border border-brand-accent/20">
              <Layers size={13} /> Two Integrated Business Pillars
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-heading tracking-tight font-heading">
              Our Core Operations & Services
            </h2>
            <p className="text-text-body text-sm sm:text-base mt-3 leading-relaxed">
              Step-Up Career bridges human operations with modern industry requirements: supporting high-grade AI data pipelines alongside fast-turnaround enterprise recruitment.
            </p>

            {/* Pillar Selector Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8 px-2">
              <button
                onClick={() => setSelectedPillar("all")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${selectedPillar === "all" ? "bg-brand-accent text-white shadow-sm" : "bg-bg-card border border-border-main text-text-body hover:text-text-heading"}`}
              >
                All Capabilities
              </button>
              <button
                onClick={() => setSelectedPillar("ai-data")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${selectedPillar === "ai-data" ? "bg-brand-accent text-white shadow-sm" : "bg-bg-card border border-border-main text-text-body hover:text-text-heading"}`}
              >
                <Database size={13} /> Pillar A: AI Data Operations
              </button>
              <button
                onClick={() => setSelectedPillar("workforce")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${selectedPillar === "workforce" ? "bg-brand-accent text-white shadow-sm" : "bg-bg-card border border-border-main text-text-body hover:text-text-heading"}`}
              >
                <Users size={13} /> Pillar B: Workforce & Staffing
              </button>
            </div>
          </div>

          {/* Pillar A: AI Data Operations Cards */}
          {(selectedPillar === "all" || selectedPillar === "ai-data") && (
            <div className="mb-16">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-3 border-b border-border-main">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-brand-accent/10 text-brand-accent flex items-center justify-center shrink-0">
                    <Database size={16} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-text-heading font-heading">Pillar A — AI Data Operations</h3>
                    <p className="text-xs text-text-body">Human-in-the-loop data collection, annotation, and validation workflows</p>
                  </div>
                </div>
                <Link 
                  href="/ai-data" 
                  className="text-xs font-bold text-brand-accent hover:underline flex items-center gap-1 self-start sm:self-auto shrink-0"
                >
                  <span>View Dedicated AI Data Page</span> &rarr;
                </Link>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {aiDataServices.map((svc, idx) => (
                  <motion.div
                    key={svc.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    onClick={() => setActiveModalCard({
                      title: svc.title,
                      badge: `AI Data Operations • ${svc.tag}`,
                      iconText: "⚡",
                      desc: svc.desc,
                      points: svc.features,
                      metricLabel: "Operational Standard",
                      metricValue: "Double-Pass QA & SLA Protected",
                      primaryActionText: "Discuss Scope via WhatsApp",
                      primaryActionUrl: `https://wa.me/917697334430?text=${encodeURIComponent(`Hi Step-Up Career, I would like to discuss: ${svc.title}`)}`,
                      secondaryActionText: "View Dedicated AI Data Page",
                      secondaryActionUrl: "/ai-data"
                    })}
                    className="p-6 rounded-2xl bg-bg-card border border-border-main hover:border-brand-accent/50 hover:shadow-2xl transition-all flex flex-col justify-between group cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2.5 py-0.5 rounded-md bg-brand-accent/10 text-brand-accent text-[10px] font-bold uppercase tracking-wider">
                          {svc.tag}
                        </span>
                        <div className="w-7 h-7 rounded-lg bg-bg-main border border-border-main flex items-center justify-center text-text-body group-hover:text-brand-accent transition-colors">
                          <CheckCircle2 size={14} />
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-text-heading mb-2 font-heading group-hover:text-brand-accent transition-colors">
                        {svc.title}
                      </h4>
                      <p className="text-xs text-text-body leading-relaxed mb-4">
                        {svc.desc}
                      </p>

                      <ul className="space-y-1.5 pt-3 border-t border-border-main/50 text-[11px] text-text-body">
                        {svc.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent"></span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 mt-4 border-t border-border-main/50 flex items-center justify-between text-xs">
                      <span className="font-bold text-brand-accent group-hover:underline flex items-center gap-1">
                        <span>Click for overview</span> &rarr;
                      </span>
                      <span className="text-[10px] text-text-body/60 font-mono">Quick Pop-up</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Pillar B: Workforce & Talent Solutions Cards */}
          {(selectedPillar === "all" || selectedPillar === "workforce") && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-3 border-b border-border-main">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <Users size={16} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-text-heading font-heading">Pillar B — Talent & Workforce Solutions</h3>
                    <p className="text-xs text-text-body">Permanent recruitment, bulk hiring drives, and project staffing across India</p>
                  </div>
                </div>
                <Link 
                  href="/services" 
                  className="text-xs font-bold text-brand-accent hover:underline flex items-center gap-1 self-start sm:self-auto shrink-0"
                >
                  <span>Explore all hiring solutions</span> &rarr;
                </Link>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {workforceServices.map((svc, idx) => (
                  <motion.div
                    key={svc.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    onClick={() => setActiveModalCard({
                      title: svc.title,
                      badge: `Workforce • ${svc.tag}`,
                      iconText: "👥",
                      desc: svc.desc,
                      points: svc.features,
                      metricLabel: "Candidate Turnaround",
                      metricValue: "48-Hour Verified Shortlists",
                      primaryActionText: "Discuss Hiring Needs via WhatsApp",
                      primaryActionUrl: `https://wa.me/917697334430?text=${encodeURIComponent(`Hi Step-Up Career, I have a requirement for: ${svc.title}`)}`,
                      secondaryActionText: "Explore Workforce Solutions",
                      secondaryActionUrl: `/services#${svc.id}`
                    })}
                    className="p-6 rounded-2xl bg-bg-card border border-border-main hover:border-brand-accent/50 hover:shadow-2xl transition-all flex flex-col justify-between group cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider">
                          {svc.tag}
                        </span>
                        <div className="w-7 h-7 rounded-lg bg-bg-main border border-border-main flex items-center justify-center text-text-body group-hover:text-brand-accent transition-colors">
                          <CheckCircle2 size={14} />
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-text-heading mb-2 font-heading group-hover:text-brand-accent transition-colors">
                        {svc.title}
                      </h4>
                      <p className="text-xs text-text-body leading-relaxed mb-4">
                        {svc.desc}
                      </p>

                      <ul className="space-y-1.5 pt-3 border-t border-border-main/50 text-[11px] text-text-body">
                        {svc.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 mt-4 border-t border-border-main/50 flex items-center justify-between text-xs">
                      <span className="font-bold text-brand-accent group-hover:underline flex items-center gap-1">
                        <span>Click for overview</span> &rarr;
                      </span>
                      <span className="text-[10px] text-text-body/60 font-mono">Quick Pop-up</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5-Step Project Delivery Engine (Bespoke Workflow Component) */}
      <section className="py-24 px-4 sm:px-6 bg-bg-card border-y border-border-main relative z-10 transition-colors">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-semibold mb-2.5 border border-brand-accent/20">
              <FileCheck size={13} /> Disciplined Execution
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-heading tracking-tight font-heading">
              How Project Delivery Works
            </h2>
            <p className="text-text-body text-sm sm:text-base mt-2">
              A structured operational methodology that turns complex project specs into consistent, verified deliverables.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {deliverySteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-5 rounded-2xl bg-bg-main border border-border-main hover:border-brand-accent/50 transition-all flex flex-col justify-between relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-extrabold text-brand-accent font-heading font-mono">
                      {step.num}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-brand-accent/40 group-hover:bg-brand-accent transition-colors"></span>
                  </div>

                  <h3 className="text-sm font-bold text-text-heading mb-1 font-heading">
                    {step.title}
                  </h3>
                  <span className="text-[10px] font-semibold text-brand-accent uppercase tracking-wider block mb-2">
                    {step.subtitle}
                  </span>
                  <p className="text-xs text-text-body leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Step-Up Career Enterprise Recruitment OS (CRM + ATS + HRMS) */}
      <section id="platform" className="py-24 px-4 sm:px-6 bg-slate-950 text-white relative z-10 overflow-hidden">
        {/* Glow effects */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/15 rounded-full filter blur-[140px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-[450px] h-[450px] bg-teal-500/10 rounded-full filter blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 text-xs font-semibold tracking-wide uppercase mb-4">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
              🚀 Enterprise Recruitment CRM + ATS + HRMS
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white font-heading mb-4 leading-tight">
              Powering Modern Recruitment Agencies <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-teal-400 bg-clip-text text-transparent">
                from Sourcing to Payroll
              </span>
            </h2>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Stop juggling multiple disjointed tools. Manage client mandates, source and screen candidates across portals, schedule interviews, track attendance, and generate payslips — all under one roof.
            </p>
          </div>

          {/* 3 Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Recruitment CRM */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              onClick={() => setActiveModalCard({
                title: "Recruitment CRM",
                badge: "Enterprise CRM • Client Side",
                subtitle: "Manage High-Value Clients & Revenue Operations",
                iconText: "🎯",
                desc: "Centralize corporate accounts, client contracts, agreed fee percentages, commercial terms, and statutory GST invoicing. Never miss replacement guarantee deadlines.",
                points: [
                  "Client contracts, commercial terms & 18% GST invoicing",
                  "Open job requisitions & mandate lifecycle tracking",
                  "Guarantee tenure countdown & replacement warranty alerts",
                  "Client magic link portal for instant 1-click shortlist review",
                  "Automated payment reconciliation and billing reports"
                ],
                metricLabel: "Mandates & Billing",
                metricValue: "18% GST Compliant",
                primaryActionText: "Access CRM Portal (crm.stepup-career.in)",
                primaryActionUrl: "https://crm.stepup-career.in",
                secondaryActionText: "Request Client Credentials",
                secondaryActionUrl: "https://wa.me/917697334430?text=Hi%20Step-Up%20Career,%20we%20want%20to%20request%20client%20access%20to%20your%20Recruitment%20CRM."
              })}
              className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/60 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all flex flex-col justify-between shadow-xl group cursor-pointer"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center text-indigo-400 text-xl font-bold mb-6 group-hover:scale-110 transition-transform">
                  🎯
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white font-heading">Recruitment CRM</h3>
                  <span className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 text-[10px] font-bold uppercase tracking-wider">
                    Client Side
                  </span>
                </div>
                <p className="text-xs font-semibold text-indigo-400 mb-2">Manage Clients &amp; Revenue</p>
                <p className="text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">
                  Manage high-value corporate mandates, commercial terms, replacement warranties, and revenue operations.
                </p>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-300 pt-4 border-t border-slate-800">
                  <li className="flex items-start gap-2.5">
                    <span className="text-teal-400 font-bold shrink-0 mt-0.5">✓</span>
                    <span>Client contracts, commercial terms &amp; GST invoicing</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-teal-400 font-bold shrink-0 mt-0.5">✓</span>
                    <span>Open job requisitions &amp; mandate tracking</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-teal-400 font-bold shrink-0 mt-0.5">✓</span>
                    <span>Guarantee tenure countdown &amp; replacement warranties</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-teal-400 font-bold shrink-0 mt-0.5">✓</span>
                    <span>Client magic link portal for instant shortlist review</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-indigo-400 group-hover:underline font-semibold flex items-center gap-1">
                  <span>Click for quick overview</span> &rarr;
                </span>
                <span className="text-indigo-400 font-semibold font-mono">18% GST Compliant</span>
              </div>
            </motion.div>

            {/* Card 2: Applicant Tracking System (ATS) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              onClick={() => setActiveModalCard({
                title: "Applicant Tracking System (ATS)",
                badge: "Sourcing Engine • Multi-Portal",
                subtitle: "Source & Place Talent 3x Faster",
                iconText: "⚡",
                desc: "Connect your sourcing funnels (Naukri, Apna, LinkedIn, Direct Uploads) into one unified talent repository with strict deduplication and ownership locks.",
                points: [
                  "1-click bulk resume imports from Naukri, Apna & LinkedIn",
                  "Multi-stage visual hiring pipeline (Screening → Joined)",
                  "Duplicate phone & email detection with ownership locking",
                  "Recruiter calling logs, automated WhatsApp & SMS templates",
                  "E.164 phone normalization guaranteeing clean talent databases"
                ],
                metricLabel: "Deduplication Engine",
                metricValue: "E.164 Locked",
                primaryActionText: "Access CRM Portal (crm.stepup-career.in)",
                primaryActionUrl: "https://crm.stepup-career.in",
                secondaryActionText: "Request Sourcing Demo",
                secondaryActionUrl: "https://wa.me/917697334430?text=Hi%20Step-Up%20Career,%20we%20want%20to%20see%20your%20ATS%20system."
              })}
              className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-sky-500/60 hover:shadow-2xl hover:shadow-sky-500/10 transition-all flex flex-col justify-between shadow-xl group relative overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full filter blur-2xl pointer-events-none"></div>

              <div>
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-center text-sky-400 text-xl font-bold mb-6 group-hover:scale-110 transition-transform">
                  ⚡
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white font-heading">Applicant Tracking (ATS)</h3>
                  <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 text-[10px] font-bold uppercase tracking-wider">
                    Sourcing Engine
                  </span>
                </div>
                <p className="text-xs font-semibold text-sky-400 mb-2">Source &amp; Place Talent Faster</p>
                <p className="text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">
                  Streamline multi-portal resume intake, interview scheduling, and candidate ownership pipelines.
                </p>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-300 pt-4 border-t border-slate-800">
                  <li className="flex items-start gap-2.5">
                    <span className="text-teal-400 font-bold shrink-0 mt-0.5">✓</span>
                    <span>One-click bulk resume imports from Naukri, Apna &amp; LinkedIn</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-teal-400 font-bold shrink-0 mt-0.5">✓</span>
                    <span>Multi-stage visual hiring pipeline (Screening to Joined)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-teal-400 font-bold shrink-0 mt-0.5">✓</span>
                    <span>Duplicate phone &amp; email detection with ownership locking</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-teal-400 font-bold shrink-0 mt-0.5">✓</span>
                    <span>Candidate calling logs, WhatsApp &amp; SMS automation</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-sky-400 group-hover:underline font-semibold flex items-center gap-1">
                  <span>Click for quick overview</span> &rarr;
                </span>
                <span className="text-sky-400 font-semibold font-mono">E.164 Locked</span>
              </div>
            </motion.div>

            {/* Card 3: Team HRMS & Recruiter Tracking */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              onClick={() => setActiveModalCard({
                title: "Team HRMS & Operations",
                badge: "Staff & Payroll • Internal",
                subtitle: "Empower Your Internal Team & Operations",
                iconText: "👥",
                desc: "Empower your internal agency recruiters and management with 1-click duty clock-ins, leave approvals, automated salary slips with 12% PF calculations, and live activity leaderboards.",
                points: [
                  "1-click duty clock-in, break timer & real-time presence board",
                  "Leave application & manager authorization workflows",
                  "Department salary structure with 12% statutory PF & LOP calculation",
                  "Recruiter calling targets, submissions tracking & leaderboards",
                  "Automated salary slip generation and monthly payroll exports"
                ],
                metricLabel: "Productivity & Payroll",
                metricValue: "12% PF Automated",
                primaryActionText: "Access CRM Portal (crm.stepup-career.in)",
                primaryActionUrl: "https://crm.stepup-career.in",
                secondaryActionText: "Request Enterprise Setup",
                secondaryActionUrl: "https://wa.me/917697334430?text=Hi%20Step-Up%20Career,%20we%20want%20to%20enquire%20about%20your%20Recruitment%20HRMS."
              })}
              className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-teal-500/60 hover:shadow-2xl hover:shadow-teal-500/10 transition-all flex flex-col justify-between shadow-xl group cursor-pointer"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-400 text-xl font-bold mb-6 group-hover:scale-110 transition-transform">
                  👥
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white font-heading">HRMS &amp; Recruiter Tracking</h3>
                  <span className="px-2 py-0.5 rounded bg-teal-500/15 text-teal-300 text-[10px] font-bold uppercase tracking-wider">
                    Staff &amp; Payroll
                  </span>
                </div>
                <p className="text-xs font-semibold text-teal-400 mb-2">Empower Your Internal Team</p>
                <p className="text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">
                  Track recruiter attendance, manage team leaves, monitor leaderboards, and automate payroll with PF deductions.
                </p>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-300 pt-4 border-t border-slate-800">
                  <li className="flex items-start gap-2.5">
                    <span className="text-teal-400 font-bold shrink-0 mt-0.5">✓</span>
                    <span>One-click attendance clock-in &amp; break timer</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-teal-400 font-bold shrink-0 mt-0.5">✓</span>
                    <span>Leave application &amp; manager approval workflows</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-teal-400 font-bold shrink-0 mt-0.5">✓</span>
                    <span>Department salary structure &amp; 12% PF calculation</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-teal-400 font-bold shrink-0 mt-0.5">✓</span>
                    <span>Real-time team presence board &amp; recruiter leaderboards</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-teal-400 group-hover:underline font-semibold flex items-center gap-1">
                  <span>Click for quick overview</span> &rarr;
                </span>
                <span className="text-teal-400 font-semibold font-mono">12% PF &amp; Payroll</span>
              </div>
            </motion.div>
          </div>

          {/* Metrics & Performance Strip */}
          <div className="mt-14 p-6 rounded-2xl bg-slate-900/60 border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div>
              <span className="text-2xl font-extrabold text-indigo-400 font-heading block">Zero Duplicate Profiles</span>
              <span className="text-xs text-slate-400">E.164 phone &amp; email normalization guarantees clean talent databases.</span>
            </div>
            <div>
              <span className="text-2xl font-extrabold text-sky-400 font-heading block">3x Faster Turnaround</span>
              <span className="text-xs text-slate-400">Automated candidate parsing and 1-click portal synchronization.</span>
            </div>
            <div>
              <span className="text-2xl font-extrabold text-teal-400 font-heading block">100% Data Security</span>
              <span className="text-xs text-slate-400">Multi-tenant role-based permissions, contact masking, and audit trails.</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://crm.stepup-career.in" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
            >
              <span>Access CRM Portal</span>
              <ArrowRight size={16} />
            </a>

            <a
              href="https://wa.me/917697334430?text=Hi%20Step-Up%20Career,%20we%20want%20to%20request%20client%20access%20to%20your%20Recruitment%20CRM."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-sm transition-all flex items-center justify-center gap-2"
            >
              <span>Request Client Access</span>
            </a>

            <Link
              href="/crm"
              className="w-full sm:w-auto px-6 py-4 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              View Full OS Specs &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Specialized Industry Sectors Spotlight (High-Impact Photo Cards) */}
      <section className="py-24 px-4 sm:px-6 bg-bg-main relative z-10 transition-colors">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-semibold mb-2.5 border border-brand-accent/20">
                <Sparkles size={13} /> Specialized Recruitment Expertise
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-heading tracking-tight font-heading">
                Industries We Power
              </h2>
              <p className="text-text-body text-sm sm:text-base max-w-xl mt-2">
                Custom talent sourcing pipelines built for industrial manufacturing, electronics production, education, and enterprise tech.
              </p>
            </div>
            <Link 
              href="/services" 
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-accent hover:text-brand-accent-hover hover:underline uppercase tracking-wider group"
            >
              Explore all 16 service sectors <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSectors.map((sector, sIdx) => {
              const Icon = sector.icon;
              return (
                <motion.div
                  key={sector.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: sIdx * 0.1 }}
                  className="group relative rounded-2xl overflow-hidden border border-border-main bg-bg-card shadow-md hover:shadow-2xl transition-all h-[380px] flex flex-col justify-end"
                >
                  <Image
                    src={sector.image}
                    alt={sector.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 brightness-[0.7] group-hover:brightness-[0.6]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent"></div>

                  <div className="relative z-10 p-6 space-y-2.5 text-white">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-brand-accent/90 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                        {sector.tag}
                      </span>
                      <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white">
                        <Icon size={16} />
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white font-heading leading-snug">
                      {sector.title}
                    </h3>
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                      {sector.desc}
                    </p>

                    <div className="pt-2">
                      <Link
                        href={`/services#${sector.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-300 group-hover:text-white transition-colors"
                      >
                        <span>Explore Roles</span>
                        <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Featured Jobs Section */}
      <section id="jobs" className="py-24 px-4 sm:px-6 bg-bg-card border-t border-border-main relative z-10 transition-colors">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-semibold mb-2">
                <Sparkles size={13} /> Verified Openings
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-text-heading mb-3 font-heading">Featured Opportunities</h2>
              <p className="text-text-body max-w-2xl text-sm">Direct, active openings synced live from our verified recruitment database.</p>
            </div>
            <Link 
              href="/jobs" 
              className="inline-flex items-center gap-2 text-brand-accent hover:text-brand-accent-hover font-bold transition-colors whitespace-nowrap text-base group"
            >
              View All Openings <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          {featuredJobs.length === 0 ? (
            <div className="p-12 text-center bg-bg-card border border-border-main rounded-xl text-text-body">
              <p className="font-semibold mb-2">New job openings are currently being updated.</p>
              <Link href="/jobs" className="text-brand-accent font-bold hover:underline text-sm">
                Browse Full Job Board &rarr;
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {featuredJobs.map((job, idx) => {
                const isSaved = !!savedJobs[job.id];

                return (
                  <motion.div 
                    key={job.id || idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="p-6 bg-bg-main border border-border-main rounded-xl flex flex-col justify-between hover:scale-[1.01] hover:border-brand-accent/50 transition-all group shadow-sm"
                  >
                    <div>
                      <div className="flex items-start justify-between mb-4">
                        <span className="px-3 py-1 bg-brand-accent/10 text-brand-accent text-xs font-semibold rounded-md uppercase tracking-wider">
                          {job.type || "Full-Time"}
                        </span>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => toggleSaveJob(job.id)}
                            className={`p-1.5 rounded transition-colors ${isSaved ? "text-red-500" : "text-text-body/60 hover:text-text-heading"}`}
                            title={isSaved ? "Saved" : "Save Job"}
                          >
                            <Heart size={16} fill={isSaved ? "currentColor" : "none"} />
                          </button>
                          <button 
                            onClick={() => shareJob(job)}
                            className="text-text-body/60 hover:text-brand-accent p-1.5 transition-colors"
                            title="Share Job"
                          >
                            <Share2 size={16} />
                          </button>
                        </div>
                      </div>

                      <Link 
                        href={`/jobs?id=${job.id}`}
                        className="text-xl font-bold text-text-heading mb-1 hover:text-brand-accent transition-colors font-heading line-clamp-1 block"
                        title={`View job description for ${job.title}`}
                      >
                        {job.title}
                      </Link>
                      <p className="text-sm font-semibold text-text-body mb-4">{job.company}</p>
                      
                      <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs text-text-body mb-6">
                        <div className="flex items-center gap-1.5 truncate">
                          <MapPin size={14} className="text-brand-accent shrink-0" />
                          <span className="truncate">{job.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5 truncate">
                          <Clock size={14} className="text-brand-accent shrink-0" />
                          <span className="truncate">{job.posted}</span>
                        </div>
                        <div className="flex items-center gap-1.5 col-span-2">
                          <IndianRupee size={14} className="text-brand-accent shrink-0" />
                          <span className="font-semibold text-text-heading">{job.salary}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5 min-h-[26px]">
                        {job.tags && job.tags.slice(0, 3).map((tag, tIdx) => (
                          <span key={tIdx} className="px-2.5 py-0.5 bg-bg-card border border-border-main rounded text-xs text-text-body">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Link 
                          href={`/jobs?id=${job.id}`}
                          className="w-full py-2.5 bg-bg-card hover:bg-border-main text-text-heading border border-border-main text-center font-semibold rounded-lg block text-xs transition-colors flex items-center justify-center gap-1"
                        >
                          View JD <ArrowRight size={13} />
                        </Link>
                        <Link 
                          href={`/apply?role=${encodeURIComponent(job.title)}`}
                          className="w-full py-2.5 bg-brand-accent hover:bg-brand-accent-hover text-white text-center font-bold rounded-lg block text-xs transition-colors shadow-sm flex items-center justify-center"
                        >
                          Apply Now
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Interactive Project Scope Configurator (The "Instant Requirement Builder") */}
      <section id="project-configurator" className="py-24 px-4 sm:px-6 bg-bg-main relative z-10 transition-colors scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 sm:p-12 rounded-3xl bg-bg-card border border-border-main shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-accent/10 rounded-full filter blur-3xl pointer-events-none"></div>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-500 text-xs font-bold border border-indigo-500/25">
                  <Building2 size={13} /> For Companies &amp; Employers
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-semibold border border-brand-accent/20">
                  <Sliders size={13} /> Business Requirement Builder
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-text-heading font-heading mb-3">
                Hire Talent or Scope an AI Data Project
              </h2>
              <p className="text-sm text-text-body max-w-2xl mb-6">
                Are you an enterprise, HR manager, or project lead? Select your specifications below to receive an operational scope and estimated turnaround from our delivery team.
              </p>

              {/* Role Selector: Prevent candidates from accidentally submitting employer enquiries */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                <button
                  type="button"
                  onClick={() => setConfigVisitorType("employer")}
                  className={`p-3.5 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                    configVisitorType === "employer"
                      ? "border-brand-accent bg-brand-accent/10 shadow-sm"
                      : "border-border-main bg-bg-main hover:border-brand-accent/40"
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg bg-brand-accent/15 text-brand-accent flex items-center justify-center shrink-0">
                    <Building2 size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-text-heading block">I am an Employer / Client</span>
                    <span className="text-[11px] text-text-body">Looking to hire staff or outsource AI data</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setConfigVisitorType("candidate")}
                  className={`p-3.5 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                    configVisitorType === "candidate"
                      ? "border-emerald-500 bg-emerald-500/10 shadow-sm"
                      : "border-border-main bg-bg-main hover:border-emerald-500/40"
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-text-heading block">I am a Job Seeker / Candidate</span>
                    <span className="text-[11px] text-text-body">Looking for a job &amp; want to apply free</span>
                  </div>
                </button>
              </div>

              {configVisitorType === "candidate" ? (
                <div className="p-6 sm:p-8 rounded-2xl bg-bg-main border border-emerald-500/30 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
                    <Briefcase size={24} />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-text-heading font-heading">
                      Looking for a Job? Apply Directly Here
                    </h3>
                    <p className="text-xs sm:text-sm text-text-body max-w-md mx-auto">
                      The enquiry form is only for companies hiring talent. As a candidate, browse our verified openings or submit your resume for free.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <Link
                      href="/jobs"
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-accent hover:bg-brand-accent-hover text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-sm"
                    >
                      <span>Browse Open Jobs</span>
                      <ArrowRight size={15} />
                    </Link>
                    <Link
                      href="/apply"
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-bg-card hover:bg-border-main border border-border-main text-text-heading font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                    >
                      <span>Submit Resume Directly</span>
                    </Link>
                  </div>
                </div>
              ) : (
              <div className="space-y-6">
                {/* 0. Company / Organization Name */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-text-heading block mb-2">
                    1. Company / Organization Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={configCompanyName}
                    onChange={(e) => setConfigCompanyName(e.target.value)}
                    placeholder="e.g. Acme Electronics Pvt. Ltd."
                    className="w-full px-4 py-3 rounded-xl bg-bg-main border border-border-main text-text-heading text-sm font-medium focus:outline-none focus:border-brand-accent"
                  />
                </div>

                {/* 1. Pillar Selection */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-text-heading block mb-2">
                    2. Select Service Pillar
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setConfigService("ai-data");
                        setConfigSubtype("Data Annotation & Labelling");
                      }}
                      className={`p-4 rounded-xl border text-left transition-all ${configService === "ai-data" ? "border-brand-accent bg-brand-accent/10 shadow-sm" : "border-border-main bg-bg-main hover:border-brand-accent/40"}`}
                    >
                      <Database className="text-brand-accent mb-1.5" size={18} />
                      <span className="text-sm font-bold text-text-heading block">AI Data Operations</span>
                      <span className="text-xs text-text-body">Data collection, annotation, QA validation</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setConfigService("recruitment");
                        setConfigSubtype("Specialized Technical Recruitment");
                      }}
                      className={`p-4 rounded-xl border text-left transition-all ${configService === "recruitment" ? "border-brand-accent bg-brand-accent/10 shadow-sm" : "border-border-main bg-bg-main hover:border-brand-accent/40"}`}
                    >
                      <Users className="text-brand-accent mb-1.5" size={18} />
                      <span className="text-sm font-bold text-text-heading block">Talent & Workforce</span>
                      <span className="text-xs text-text-body">Bulk hiring, IT, EMS & manufacturing staffing</span>
                    </button>
                  </div>
                </div>

                {/* 2. Specific Service Subtype */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-text-heading block mb-2">
                    3. Specific Requirement Focus
                  </label>
                  <select
                    value={configSubtype}
                    onChange={(e) => setConfigSubtype(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-bg-main border border-border-main text-text-heading text-sm font-medium focus:outline-none focus:border-brand-accent"
                  >
                    {configService === "ai-data" ? (
                      <>
                        <option value="Data Annotation & Labelling">Data Annotation & Labelling (CV / NLP)</option>
                        <option value="Multimodal Data Collection">Multimodal Data Collection (Image, Audio, Video)</option>
                        <option value="Data Processing & Categorisation">Data Processing & Categorisation</option>
                        <option value="Quality Review & Verification">Quality Review & Verification (Dual-pass QA)</option>
                        <option value="Human-in-the-Loop Operations">Human-in-the-Loop & Model Evaluation</option>
                        <option value="Distributed Project Workforce">Distributed Project Workforce Mobilization</option>
                      </>
                    ) : (
                      <>
                        <option value="Specialized Technical Recruitment">Specialized Technical Recruitment (IT, Cloud, Dev)</option>
                        <option value="EMS & Electronics Assembly Staffing">EMS & Electronics Assembly Staffing (SMT lines)</option>
                        <option value="Manufacturing & Plant Engineering">Manufacturing & Plant Engineering</option>
                        <option value="Bulk & Volume Hiring Drives">Bulk & Volume Hiring Drives</option>
                        <option value="EdTech & Inside Sales Hiring">EdTech & Inside Sales Hiring</option>
                        <option value="Project-Based Contract Staffing">Project-Based Contract Staffing</option>
                      </>
                    )}
                  </select>
                </div>

                {/* 3. Scope & Timeline Grid */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-text-heading block mb-2">
                      4. Project Scope / Volume
                    </label>
                    <select
                      value={configVolume}
                      onChange={(e) => setConfigVolume(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-bg-main border border-border-main text-text-heading text-sm font-medium focus:outline-none focus:border-brand-accent"
                    >
                      <option value="Pilot (<10k units / 1-5 roles)">Pilot Project (&lt;10k units / 1-5 roles)</option>
                      <option value="Medium Volume (10k-100k units / 5-20 roles)">Medium Volume (10k–100k units / 5–20 roles)</option>
                      <option value="Enterprise Scale (>100k units / 20+ roles)">Enterprise Scale (&gt;100k units / 20+ roles)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-text-heading block mb-2">
                      5. Target Launch Timeline
                    </label>
                    <select
                      value={configTimeline}
                      onChange={(e) => setConfigTimeline(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-bg-main border border-border-main text-text-heading text-sm font-medium focus:outline-none focus:border-brand-accent"
                    >
                      <option value="Immediate (Within 1-2 weeks)">Immediate (Within 1–2 weeks)</option>
                      <option value="Planned (Within 1 month)">Planned (Within 1 month)</option>
                      <option value="Exploring Feasibility">Exploring Feasibility / R&amp;D</option>
                    </select>
                  </div>
                </div>

                {/* Employer confirmation checkbox + Action Buttons */}
                <div className="pt-4 border-t border-border-main/60 space-y-4">
                  <label className="flex items-start gap-2.5 text-xs text-text-body cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={configEmployerConfirmed}
                      onChange={(e) => setConfigEmployerConfirmed(e.target.checked)}
                      className="mt-0.5 rounded border-border-main accent-brand-accent w-4 h-4 shrink-0 cursor-pointer"
                    />
                    <span>
                      I confirm I represent a <strong className="text-text-heading">company / employer</strong> looking to hire staff or outsource an AI data project{" "}
                      <span className="text-text-body/70">(not a job seeker applying for a job).</span>
                    </span>
                  </label>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-xs text-text-body text-center sm:text-left">
                      <span className="font-semibold text-text-heading block">🏢 Corporate &amp; Client Enquiries Only</span>
                      <span>Job seekers: please apply via our <Link href="/jobs" className="text-brand-accent hover:underline font-semibold">Job Board</Link></span>
                    </div>

                    {canSubmitEmployerEnquiry ? (
                      <a
                        href={buildWhatsappConfiguratorUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-8 py-3.5 bg-brand-accent hover:bg-brand-accent-hover text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2"
                      >
                        <span>Submit Employer Enquiry via WhatsApp</span>
                        <Send size={15} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="Enter your company name and confirm you are an employer to continue"
                        className="w-full sm:w-auto px-8 py-3.5 bg-border-main text-text-body font-bold rounded-xl text-sm flex items-center justify-center gap-2 opacity-60 cursor-not-allowed"
                      >
                        <span>Enter Company &amp; Confirm Above</span>
                        <Send size={15} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-24 px-4 sm:px-6 bg-bg-card border-y border-border-main relative z-10 transition-colors">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-heading mb-4 font-heading">Our Timeline</h2>
            <p className="text-text-body max-w-xl mx-auto text-sm">Tracking our milestones from initial registration to dual-pillar national delivery.</p>
          </div>
          
          <div className="relative border-l border-border-main pl-8 space-y-12 max-w-lg mx-auto">
            {timelineMilestones.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-brand-accent border-4 border-bg-card flex items-center justify-center shadow-sm"></div>
                
                <span className="text-xs font-bold text-brand-accent tracking-wider uppercase">{item.year}</span>
                <h3 className="text-xl font-bold text-text-heading mb-1.5 font-heading">{item.title}</h3>
                <p className="text-sm text-text-body leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Logos / Sectors Banner */}
      <section className="py-16 bg-bg-main relative z-10 transition-colors overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-text-body mb-8">
            Supporting critical industrial &amp; technology workflows across India
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 md:gap-12 opacity-60 dark:opacity-40">
            {["AI & Data Teams", "EMS & Electronics Assembly", "Manufacturing & Heavy Engineering", "EdTech & Education", "Information Technology", "Enterprise Operations"].map((sector, i) => (
              <span key={i} className="text-sm sm:text-base font-bold tracking-wider text-text-body font-heading text-center">
                {sector}
              </span>
            ))}
          </div>
        </div>
      </section>
      {/* Interactive Card Details Pop-Up Modal */}
      <AnimatePresence>
        {activeModalCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setActiveModalCard(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-md"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-bg-card border border-border-main p-5 sm:p-8 shadow-2xl z-10 my-8 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Subtle Atmospheric Glow inside Modal */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-accent/10 rounded-full filter blur-3xl pointer-events-none" />

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveModalCard(null)}
                className="absolute top-5 right-5 p-2 rounded-xl text-text-body hover:text-text-heading hover:bg-bg-main border border-transparent hover:border-border-main transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>

              {/* Header */}
              <div className="flex items-center gap-3.5 mb-4 pr-10">
                {activeModalCard.iconText && (
                  <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 border border-brand-accent/25 flex items-center justify-center text-2xl shrink-0">
                    {activeModalCard.iconText}
                  </div>
                )}
                <div>
                  <span className="px-2.5 py-0.5 rounded-md bg-brand-accent/15 text-brand-accent text-[10px] font-bold uppercase tracking-wider block w-fit mb-1">
                    {activeModalCard.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-text-heading font-heading leading-snug">
                    {activeModalCard.title}
                  </h3>
                </div>
              </div>

              {activeModalCard.subtitle && (
                <p className="text-xs font-semibold text-brand-accent mb-2">
                  {activeModalCard.subtitle}
                </p>
              )}

              <p className="text-xs sm:text-sm text-text-body leading-relaxed mb-6">
                {activeModalCard.desc}
              </p>

              {/* Verified Checklist Points */}
              <div className="space-y-2.5 pt-4 border-t border-border-main mb-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-text-body/70 block mb-2 font-mono">
                  Key Specifications &amp; Capabilities
                </span>
                {activeModalCard.points.map((pt, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-heading">
                    <CheckCircle2 size={16} className="text-teal-500 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              {/* Metric strip if available */}
              {activeModalCard.metricLabel && (
                <div className="p-3 rounded-xl bg-bg-main border border-border-main flex items-center justify-between text-xs mb-6">
                  <span className="text-text-body font-mono">{activeModalCard.metricLabel}</span>
                  <span className="font-bold text-brand-accent font-mono">{activeModalCard.metricValue}</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <a
                  href={activeModalCard.primaryActionUrl}
                  target={activeModalCard.primaryActionUrl.startsWith("http") ? "_blank" : undefined}
                  rel={activeModalCard.primaryActionUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-brand-accent hover:bg-brand-accent-hover text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>{activeModalCard.primaryActionText}</span>
                  <ArrowRight size={15} />
                </a>

                {activeModalCard.secondaryActionUrl && (
                  <a
                    href={activeModalCard.secondaryActionUrl}
                    target={activeModalCard.secondaryActionUrl.startsWith("http") ? "_blank" : undefined}
                    rel={activeModalCard.secondaryActionUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="w-full sm:w-auto py-3.5 px-5 rounded-xl bg-bg-main hover:bg-border-main border border-border-main text-text-heading font-semibold text-xs transition-all text-center"
                  >
                    <span>{activeModalCard.secondaryActionText}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
