"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import { UploadCloud, Send, User, Mail, Phone, Briefcase, Award, ShieldCheck, CheckCircle, ArrowRight, MessageCircle } from "lucide-react";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const DOMAIN_SKILL_SUGGESTIONS: Record<string, string[]> = {
  IT: ["Java", "Python", "SQL", "React", "Node.js", "SAP", "HTML/CSS", "AWS", "QA Testing"],
  "Non-IT": ["BDM", "Inside Sales", "Field Sales", "Lead Generation", "Customer Support", "CRM", "MS Excel", "Operations"],
  "AI Data": ["Data Annotation", "Bounding Box", "NLP Tagging", "RLHF Evaluation", "Quality Assurance", "Audio/Video QA", "Excel"],
  "Manufacturing / EMS": ["SMT Line", "PCB Assembly", "CNC Operation", "Quality Control", "EHS Safety", "Plant Maintenance", "Inventory"],
  "Finance / Accounts": ["Tally", "GST Filing", "Bookkeeping", "Bank Reconciliation", "Invoicing", "TDS", "MS Excel", "SAP FICO"],
};

function ApplyForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("");
  const [skillsText, setSkillsText] = useState("");
  const [formError, setFormError] = useState("");
  const [submittedInfo, setSubmittedInfo] = useState<{ name: string; role: string; whatsappUrl: string } | null>(null);
  const searchParams = useSearchParams();
  const roleFromUrl = searchParams.get("role") || "";

  const handleAddSkill = (skill: string) => {
    const existing = skillsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (existing.some((s) => s.toLowerCase() === skill.toLowerCase())) return;
    setSkillsText(existing.length > 0 ? `${existing.join(", ")}, ${skill}` : skill);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    const formData = new FormData(e.currentTarget);
    const nameVal = String(formData.get("name") || "").trim();
    const phoneRaw = String(formData.get("phone") || "").trim();
    const emailVal = String(formData.get("email") || "").trim();
    const roleVal = String(formData.get("role") || "").trim();
    const skillsVal = String(formData.get("skills") || "").trim();
    const currentLocVal = String(formData.get("currentLocation") || "").trim();
    const preferredLocVal = String(formData.get("preferredLocation") || "").trim();

    if (!/^[a-zA-Z\s.]{2,60}$/.test(nameVal)) {
      setFormError("Please enter a valid Full Name (letters only, at least 2 characters).");
      return;
    }

    const digitsOnly = phoneRaw.replace(/[\s\-()]/g, "");
    const normalizedPhone = digitsOnly.startsWith("+91")
      ? digitsOnly.slice(3)
      : digitsOnly.startsWith("91") && digitsOnly.length === 12
        ? digitsOnly.slice(2)
        : digitsOnly;

    if (!/^[6-9]\d{9}$/.test(normalizedPhone) || /^(\d)\1{9}$/.test(normalizedPhone)) {
      setFormError("Please enter a valid 10-digit Indian mobile number (e.g. +91 98765 43210).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(emailVal)) {
      setFormError("Please enter a valid email address (e.g. name@gmail.com).");
      return;
    }

    if (roleVal.length < 2 || !/[a-zA-Z]{2,}/.test(roleVal)) {
      setFormError("Please enter a valid Role Applied For.");
      return;
    }

    if (skillsVal.length < 2 || !/[a-zA-Z]{2,}/.test(skillsVal)) {
      setFormError("Please enter valid Primary Skills (e.g. Python, SQL, BDM).");
      return;
    }

    if (currentLocVal.length < 2 || !/[a-zA-Z]{2,}/.test(currentLocVal) || preferredLocVal.length < 2 || !/[a-zA-Z]{2,}/.test(preferredLocVal)) {
      setFormError("Please enter valid city names for Current and Preferred Location.");
      return;
    }

    const fileInput = document.getElementById("resume") as HTMLInputElement;
    const file = fileInput?.files?.[0];
    if (file && file.size > 5 * 1024 * 1024) {
      setFormError("Resume file size must be 5MB or less.");
      return;
    }

    setIsSubmitting(true);

    // Convert resume file to base64 so Apps Script can save it to Google Drive
    let fileBase64 = "";
    let fileMimeType = "";
    if (file) {
      fileMimeType = file.type || "application/octet-stream";
      fileBase64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
          const result = reader.result as string;
          // Strip the data URL prefix (e.g. "data:application/pdf;base64,")
          resolve(result.split(",")[1] || "");
        };
        reader.readAsDataURL(file);
      });
    }

    const candidateId = `SUC-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    const data = {
      candidateId,
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      role: formData.get("role"),
      qualification: formData.get("qualification"),
      experience: formData.get("experience"),
      domain: formData.get("domain"),
      skills: formData.get("skills"),
      currentLocation: formData.get("currentLocation"),
      preferredLocation: formData.get("preferredLocation"),
      currentCtc: formData.get("currentCtc"),
      expectedCtc: formData.get("expectedCtc"),
      noticePeriod: formData.get("noticePeriod"),
      candidateStatus: "New",
      lastContacted: "",
      suitableRoles: formData.get("role"),
      fileName: file?.name || "",
      fileBase64,
      fileMimeType,
    };

    try {
      const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;
      
      if (GOOGLE_SCRIPT_URL) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify(data),
        }).catch((err) => console.warn("Google Script error:", err));
      }
    } catch (error) {
      console.warn("Application submission error:", error);
    } finally {
      setIsSubmitting(false);
      const whatsappMessage = `Hi Step-Up Career, I just submitted my application on the website.\nCandidate ID: ${data.candidateId}\nName: ${data.name || ""}\nRole Applied: ${data.role || ""}\nQualification: ${data.qualification || ""}\nDomain: ${data.domain || ""}\nExperience: ${data.experience || ""}\nSkills: ${data.skills || ""}\nCurrent / Preferred Location: ${data.currentLocation || ""} -> ${data.preferredLocation || ""}\nCurrent / Expected CTC: ${data.currentCtc || "N/A"} -> ${data.expectedCtc || ""}\nNotice Period: ${data.noticePeriod || ""}\n(I am attaching my resume here)`;
      const whatsappUrl = `https://wa.me/917697334430?text=${encodeURIComponent(whatsappMessage)}`;
      setSubmittedInfo({
        name: String(data.name || "Candidate"),
        role: String(data.role || "Open Role"),
        whatsappUrl,
      });
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  };

  if (submittedInfo) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="bg-bg-card p-6 sm:p-10 rounded-2xl border border-border-main shadow-sm text-center space-y-5"
      >
        <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto">
          <CheckCircle size={28} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-text-heading font-heading">
            Application Submitted!
          </h2>
          <p className="text-sm text-text-body max-w-md mx-auto leading-relaxed">
            Thank you, <strong className="text-text-heading">{submittedInfo.name}</strong>. Your application for{" "}
            <strong className="text-brand-accent">{submittedInfo.role}</strong> has been recorded.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={submittedInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <MessageCircle size={16} />
            <span>Open WhatsApp to Attach Resume</span>
          </a>
          <Link
            href="/jobs"
            className="w-full sm:w-auto px-6 py-3 bg-bg-main hover:bg-border-main border border-border-main text-text-heading font-semibold rounded-xl text-sm transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Browse More Jobs</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedInfo(null);
            setFileName("");
          }}
          className="text-xs text-text-body hover:text-brand-accent underline cursor-pointer"
        >
          Submit another application
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-bg-card p-6 sm:p-10 rounded-2xl border border-border-main shadow-sm"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-text-heading flex items-center gap-1.5">
              <User size={14} className="text-brand-accent" /> Full Name
            </label>
            <input 
              type="text" 
              name="name" 
              placeholder="e.g. John Doe" 
              className="w-full px-4 py-2.5 rounded-lg glass-input text-sm" 
              required 
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-text-heading flex items-center gap-1.5">
              <Phone size={14} className="text-brand-accent" /> Phone Number
            </label>
            <input 
              type="tel" 
              name="phone" 
              placeholder="+91 98765 43210" 
              className="w-full px-4 py-2.5 rounded-lg glass-input text-sm" 
              required 
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-text-heading flex items-center gap-1.5">
            <Mail size={14} className="text-brand-accent" /> Email Address
          </label>
          <input 
            type="email" 
            name="email" 
            placeholder="john@example.com" 
            className="w-full px-4 py-2.5 rounded-lg glass-input text-sm" 
            required 
          />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-text-heading flex items-center gap-1.5">
              <Briefcase size={14} className="text-brand-accent" /> Role Applied For
            </label>
            <input 
              type="text" 
              name="role" 
              defaultValue={roleFromUrl} 
              placeholder="e.g. Full Stack Developer" 
              className="w-full px-4 py-2.5 rounded-lg glass-input text-sm" 
              required 
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-text-heading flex items-center gap-1.5">
              <Award size={14} className="text-brand-accent" /> Highest Qualification
            </label>
            <select
              name="qualification"
              className="w-full px-4 py-2.5 rounded-lg glass-input text-sm bg-bg-main"
              required
            >
              <option value="">Select Qualification</option>
              <option value="B.Tech / B.E.">B.Tech / B.E.</option>
              <option value="BCA / MCA">BCA / MCA</option>
              <option value="B.Sc / M.Sc">B.Sc / M.Sc</option>
              <option value="B.Com / M.Com">B.Com / M.Com</option>
              <option value="BBA / MBA">BBA / MBA</option>
              <option value="BA / MA">BA / MA</option>
              <option value="Diploma / ITI">Diploma / ITI</option>
              <option value="12th / Undergraduate">12th / Undergraduate</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-text-heading flex items-center gap-1.5">
              <Briefcase size={14} className="text-brand-accent" /> Experience Level
            </label>
            <select 
              name="experience" 
              className="w-full px-4 py-2.5 rounded-lg glass-input text-sm bg-bg-main" 
              required
            >
              <option value="">Select Experience</option>
              <option value="Fresher">Fresher (0 Years)</option>
              <option value="1-3 Years">Experienced (1 - 3 Years)</option>
              <option value="3-5 Years">Experienced (3 - 5 Years)</option>
              <option value="5+ Years">Experienced (5+ Years)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-text-heading flex items-center gap-1.5">
              <Briefcase size={14} className="text-brand-accent" /> Primary Domain
            </label>
            <select
              name="domain"
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg glass-input text-sm bg-bg-main"
              required
            >
              <option value="">Select Domain</option>
              <option value="IT">IT / Software / Tech</option>
              <option value="Non-IT">Non-IT (Sales, BPO, Operations, Retail)</option>
              <option value="AI Data">AI Data Operations / Annotation</option>
              <option value="Manufacturing / EMS">Manufacturing / EMS / Engineering</option>
              <option value="Finance / Accounts">Finance / Accounts</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-text-heading flex items-center gap-1.5">
            <Award size={14} className="text-brand-accent" /> Primary Skills
          </label>
          <input 
            type="text" 
            name="skills" 
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            placeholder="e.g. Python, SQL, BDM, Java, SAP, Excel" 
            className="w-full px-4 py-2.5 rounded-lg glass-input text-sm" 
            required 
          />
          {selectedDomain && DOMAIN_SKILL_SUGGESTIONS[selectedDomain] && (
            <div className="pt-1 space-y-1.5">
              <span className="text-[11px] text-text-body/80 block">
                Suggested skills for <strong className="text-text-heading">{selectedDomain}</strong> (click to add):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {DOMAIN_SKILL_SUGGESTIONS[selectedDomain].map((skill) => {
                  const isAdded = skillsText
                    .split(",")
                    .map((s) => s.trim().toLowerCase())
                    .includes(skill.toLowerCase());
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => handleAddSkill(skill)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                        isAdded
                          ? "bg-brand-accent text-white border-brand-accent"
                          : "bg-bg-main hover:border-brand-accent text-text-heading border-border-main"
                      }`}
                    >
                      {isAdded ? `✓ ${skill}` : `+ ${skill}`}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-text-heading">
              Current Location (City)
            </label>
            <input
              type="text"
              name="currentLocation"
              placeholder="e.g. Jabalpur, Pune, Delhi"
              className="w-full px-4 py-2.5 rounded-lg glass-input text-sm"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-text-heading">
              Preferred Location
            </label>
            <input
              type="text"
              name="preferredLocation"
              placeholder="e.g. Bangalore, Remote, Any"
              className="w-full px-4 py-2.5 rounded-lg glass-input text-sm"
              required
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-text-heading">
              Current CTC
            </label>
            <input
              type="text"
              name="currentCtc"
              placeholder="e.g. Fresher / 3.5 LPA"
              className="w-full px-4 py-2.5 rounded-lg glass-input text-sm"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-text-heading">
              Expected CTC
            </label>
            <input
              type="text"
              name="expectedCtc"
              placeholder="e.g. 4.5 LPA / As per norms"
              className="w-full px-4 py-2.5 rounded-lg glass-input text-sm"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-text-heading">
              Notice Period
            </label>
            <select
              name="noticePeriod"
              className="w-full px-4 py-2.5 rounded-lg glass-input text-sm bg-bg-main"
              required
            >
              <option value="">Select Availability</option>
              <option value="Immediate">Immediate Joiner</option>
              <option value="15 Days">15 Days</option>
              <option value="30 Days">30 Days</option>
              <option value="60+ Days">60+ Days</option>
            </select>
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <label className="text-xs font-bold uppercase tracking-wider text-text-heading">
            Resume / CV (PDF, DOCX)
          </label>
          <div className="border-2 border-dashed border-border-main rounded-xl p-6 text-center hover:border-brand-accent/60 transition-colors bg-bg-main cursor-pointer group">
            <input 
              type="file" 
              id="resume" 
              className="hidden" 
              accept=".pdf,.doc,.docx" 
              onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
            />
            <label htmlFor="resume" className="cursor-pointer flex flex-col items-center justify-center gap-2">
              <div className="w-10 h-10 rounded-full bg-brand-accent/10 text-brand-accent flex items-center justify-center group-hover:scale-105 transition-transform">
                <UploadCloud size={20} />
              </div>
              <div className="text-xs text-text-body font-medium">
                {fileName ? (
                  <span className="text-green-600 dark:text-green-400 font-semibold">{fileName} selected</span>
                ) : (
                  <><span className="text-brand-accent font-semibold">Click to upload</span> or drag and drop</>
                )}
              </div>
              <p className="text-[11px] text-text-body/60">PDF, DOC, DOCX up to 5MB</p>
            </label>
          </div>
        </div>

        <div className="pt-2 space-y-3">
          {formError && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-semibold">
              {formError}
            </div>
          )}
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full py-3 bg-brand-accent hover:bg-brand-accent-hover text-white font-bold rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2 text-sm disabled:opacity-60"
          >
            {isSubmitting ? "Submitting Application..." : "Submit Application"} <Send size={16} />
          </button>
        </div>

        <div className="pt-2 border-t border-border-main flex items-center justify-between text-[11px] text-text-body">
          <span className="flex items-center gap-1 text-green-600 dark:text-green-400 font-semibold">
            <CheckCircle size={13} /> 100% Free For Candidates
          </span>
          <span>Redirects to WhatsApp for resume attachment</span>
        </div>
      </form>
    </motion.div>
  );
}

export default function Apply() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-24 px-4 sm:px-6 bg-bg-main min-h-screen transition-colors flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-semibold mb-3 border border-brand-accent/20">
              <ShieldCheck size={14} /> Quick Candidate Application
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-text-heading mb-2 font-heading">
              Apply for <span className="text-brand-accent">Opportunities</span>
            </h1>
            <p className="text-xs sm:text-sm text-text-body max-w-md mx-auto">
              Submit your candidate details. Our recruitment managers will review your profile and connect you with matching employers.
            </p>
          </motion.div>

          <Suspense fallback={<div className="text-center text-text-body p-8 bg-bg-card border border-border-main rounded-xl">Loading application form...</div>}>
            <ApplyForm />
          </Suspense>
        </div>
      </main>
    </>
  );
}
