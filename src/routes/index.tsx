import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpen, Users, GraduationCap, Trophy, ArrowRight, CheckCircle2,
  Calculator, Atom, FlaskConical, Microscope, Languages, Code, BarChart3, Building2,
  Clock, Sparkles, Target, HeartHandshake, PhoneCall,
  Code2, Landmark, Brain, ChevronDown,
} from "lucide-react";
import { Globe, School } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/Section";
import heroImg from "@/assets/hero-classroom.jpg";
import logo from "@/assets/g-academy-logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "G-Academy – Excellence in Education | Offline Coaching" },
      { name: "description", content: "G-Academy offers offline coaching for High School, O Level, A Level, Matric, Inter & University students. All subjects, experienced faculty, proven results." },
      { property: "og:title", content: "G-Academy – Excellence in Education" },
      { property: "og:description", content: "Offline coaching for all levels with experienced faculty and proven results." },
    ],
  }),
  component: HomePage,
});

const highlights = [
  { icon: BookOpen, title: "PROGRAMS", desc: "High School, O Level, A Level & University coaching under one roof." },
  { icon: Trophy, title: "RESULTS", desc: "Consistent top results with excellent academic performance every year." },
  { icon: Users, title: "COACHING", desc: "Professional teachers focused on concept-based offline learning." },
  { icon: GraduationCap, title: "EVENTS", desc: "Educational activities, seminars and student engagement sessions." },
];

const programs = [
  { title: "High School", grade: "Grade 6 – 10", desc: "Strong foundation in core subjects with concept-based learning.", icon: School, color: "blue" },
  { title: "O Level", grade: "Cambridge", desc: "Complete preparation aligned with Cambridge curriculum.", icon: Globe, color: "purple" },
  { title: "A Level", grade: "AS & A2", desc: "Advanced subject mastery for top university admissions.", icon: GraduationCap, color: "indigo" },
  { title: "University", grade: "BS / BBA / BSc", desc: "Subject-wise coaching for university coursework and exams.", icon: BookOpen, color: "rose" },
];

const levels = [
  {
    id: "matric", label: "Matriculation", badge: "Grade 9–10", color: "emerald",
    streams: [
      {
        name: "Science Group",
        subjects: [
          { name: "English", icon: Languages }, { name: "Urdu", icon: BookOpen },
          { name: "Mathematics", icon: Calculator }, { name: "Physics", icon: Atom },
          { name: "Chemistry", icon: FlaskConical }, { name: "Biology / CS", icon: Microscope },
        ],
      },
      {
        name: "Arts / Humanities Group",
        subjects: [
          { name: "English", icon: Languages }, { name: "General Math", icon: Calculator },
          { name: "General Science", icon: Atom }, { name: "Pakistan Studies", icon: Globe },
        ],
      },
    ],
  },
  {
    id: "intermediate", label: "Intermediate", badge: "Grade 11–12", color: "sky",
    streams: [
      {
        name: "Pre-Medical",
        subjects: [
          { name: "Physics", icon: Atom }, { name: "Chemistry", icon: FlaskConical },
          { name: "Biology", icon: Microscope },
        ],
      },
      {
        name: "Pre-Engineering",
        subjects: [
          { name: "Physics", icon: Atom }, { name: "Chemistry", icon: FlaskConical },
          { name: "Mathematics", icon: Calculator },
        ],
      },
      {
        name: "ICS (Computer Science)",
        subjects: [
          { name: "Mathematics", icon: Calculator }, { name: "Computer Science", icon: Code2 },
          { name: "Physics / Stats", icon: BarChart3 },
        ],
      },
      {
        name: "I.Com (Commerce)",
        subjects: [
          { name: "Accounting", icon: BarChart3 }, { name: "Economics", icon: Building2 },
          { name: "Business Math", icon: Calculator },
        ],
      },
    ],
  },
  {
    id: "olevel", label: "O Level", badge: "Cambridge / Edexcel", color: "violet",
    streams: [
      {
        name: "Science Stream",
        subjects: [
          { name: "Physics", icon: Atom }, { name: "Chemistry", icon: FlaskConical },
          { name: "Biology / CS", icon: Microscope },
        ],
      },
      {
        name: "Business Stream",
        subjects: [
          { name: "Accounts", icon: BarChart3 }, { name: "Economics", icon: Building2 },
          { name: "Business Studies", icon: Globe },
        ],
      },
    ],
  },
  {
    id: "alevel", label: "A Level", badge: "AS & A2", color: "amber",
    streams: [
      {
        name: "Pre-Medical",
        subjects: [
          { name: "Biology", icon: Microscope }, { name: "Chemistry", icon: FlaskConical },
          { name: "Physics", icon: Atom },
        ],
      },
      {
        name: "Pre-Engineering",
        subjects: [
          { name: "Mathematics", icon: Calculator }, { name: "Physics", icon: Atom },
          { name: "Chemistry", icon: FlaskConical },
        ],
      },
    ],
  },
  {
    id: "university", label: "University", badge: "BS Degrees", color: "rose",
    streams: [
      {
        name: "BSCS / BSSE / BSAI",
        subjects: [
          { name: "Programming", icon: Code2 }, { name: "Data Structures", icon: BarChart3 },
          { name: "AI / Machine Learning", icon: Brain }, { name: "Software Engineering", icon: GraduationCap },
        ],
      },
      {
        name: "BS English / Psychology / Islamiyat",
        subjects: [
          { name: "Literature", icon: BookOpen }, { name: "Linguistics", icon: Languages },
          { name: "Psychology", icon: Brain }, { name: "Islamic Studies", icon: Landmark },
        ],
      },
    ],
  },
];

const colorMap: Record<string, { badge: string; dot: string; ring: string; icon: string; header: string }> = {
  emerald: {
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    dot: "bg-emerald-500", ring: "ring-emerald-200 dark:ring-emerald-800",
    icon: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400",
    header: "border-emerald-200 dark:border-emerald-800",
  },
  sky: {
    badge: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
    dot: "bg-sky-500", ring: "ring-sky-200 dark:ring-sky-800",
    icon: "text-sky-600 bg-sky-50 dark:bg-sky-900/30 dark:text-sky-400",
    header: "border-sky-200 dark:border-sky-800",
  },
  violet: {
    badge: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
    dot: "bg-violet-500", ring: "ring-violet-200 dark:ring-violet-800",
    icon: "text-violet-600 bg-violet-50 dark:bg-violet-900/30 dark:text-violet-400",
    header: "border-violet-200 dark:border-violet-800",
  },
  amber: {
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    dot: "bg-amber-500", ring: "ring-amber-200 dark:ring-amber-800",
    icon: "text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-400",
    header: "border-amber-200 dark:border-amber-800",
  },
  rose: {
    badge: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
    dot: "bg-rose-500", ring: "ring-rose-200 dark:ring-rose-800",
    icon: "text-rose-600 bg-rose-50 dark:bg-rose-900/30 dark:text-rose-400",
    header: "border-rose-200 dark:border-rose-800",
  },
};

function LevelBlock({ level }: { level: (typeof levels)[0] }) {
  const [open, setOpen] = useState(false);
  const c = colorMap[level.color];
  return (
    <div className={`rounded-2xl border bg-white dark:bg-zinc-900 shadow-sm ring-1 ${c.ring} overflow-hidden`}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-6 py-5 text-left"
        aria-expanded={open}
      >
        <div className="flex items-center gap-4">
          <span className={`h-2.5 w-2.5 rounded-full ${c.dot} shrink-0`} />
          <div>
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{level.label}</h3>
            <span className={`inline-block mt-1 text-xs font-medium px-2.5 py-0.5 rounded-full ${c.badge}`}>{level.badge}</span>
          </div>
        </div>
        <ChevronDown className={`h-5 w-5 text-zinc-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className={`border-t ${c.header} divide-y divide-zinc-100 dark:divide-zinc-800`}>
          {level.streams.map((stream) => (
            <div key={stream.name} className="px-6 py-5">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-4">
                {stream.name}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {stream.subjects.map((sub) => (
                  <div
                    key={sub.name}
                    className="flex items-center gap-3 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 px-3.5 py-2.5"
                  >
                    <span className={`h-8 w-8 shrink-0 grid place-items-center rounded-lg ${c.icon}`}>
                      <sub.icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-snug">{sub.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const faqTabs = ["General", "Admissions", "Programs"] as const;
type Tab = (typeof faqTabs)[number];

const faqs: Record<Tab, { q: string; a: string }[]> = {
  General: [
  { 
    q: "When do admissions open?", 
    a: "Admissions are open year-round, but most batches begin at the start of each academic session. Seats are limited, so early registration is recommended." 
  },
  { 
    q: "Are classes online or offline?", 
    a: "G-Academy is a fully offline academy where all classes are conducted physically on campus in a professional learning environment." 
  },
  { 
    q: "Do you take regular tests?", 
    a: "Yes — weekly quizzes, monthly assessments, class activities and full-length mock exams are conducted regularly to track student progress." 
  },
  { 
    q: "Which classes can join G-Academy?", 
    a: "Students from High School, Matric, Intermediate, O Level, A Level and University programs can join our academy." 
  },
  { 
    q: "Do you prepare students for board exams?", 
    a: "Yes, we provide complete preparation for board exams including paper practice, past papers, guess papers and mock tests." 
  },
],

Admissions: [
  { 
    q: "How much are the fees?", 
    a: "Fees vary according to the class level, program and number of subjects selected. Contact our admissions office for the latest fee details." 
  },
  { 
    q: "Is there a trial class available?", 
    a: "Yes, students can attend a free trial class before confirming admission to experience our teaching method and environment." 
  },
  { 
    q: "What documents are required for admission?", 
    a: "Students usually need a copy of their previous result card or school/college ID along with the admission form." 
  },
  { 
    q: "Can I join in the middle of the session?", 
    a: "Yes, admissions are available throughout the year depending on seat availability and batch progress." 
  },
  { 
    q: "How can I apply for admission?", 
    a: "You can visit our campus directly or contact us through our website and social media pages for admission guidance." 
  },
],

Programs: [
  { 
    q: "Do you offer all subjects?", 
    a: "Yes, we cover all major Science, Commerce and Arts subjects from High School to University level with experienced teachers." 
  },
  { 
    q: "Do you offer O Level and A Level preparation?", 
    a: "Yes, we provide complete O Level and A Level preparation with concept-based learning, past paper practice and exam guidance." 
  },
  { 
    q: "Are university subjects available?", 
    a: "Yes, selected university-level subjects including Computer Science, Statistics, Mathematics and related courses are available." 
  },
  { 
    q: "Do you offer short courses?", 
    a: "Yes, G-Academy also offers skill-based and academic support courses depending on student demand and session schedules." 
  },
  { 
    q: "What are the available class timings?", 
    a: "Morning Summer batches run from 10:00 AM – 1:00 PM, Winter Afternoon batches from 1:00 PM – 4:00 PM, and Regular Evening batches from 3:00 PM – 6:00 PM." 
  },
  { 
    q: "Do you help weak students improve?", 
    a: "Yes, special attention, revision sessions and extra guidance are provided to help weak students improve their performance and confidence." 
  },
],
};

function FAQSection() {
  const [activeTab, setActiveTab] = useState<Tab>("General");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-24 bg-muted/40">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="bg-background rounded-2xl border shadow-card p-7 pb-0">

          <h2 className="text-2xl font-semibold mb-1">Frequently asked questions</h2>
          <p className="text-sm text-muted-foreground mb-5">
            Here you will find answers to the most common questions.
          </p>

          <div className="flex gap-2 mb-5">
            {faqTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setOpenIndex(0); }}
                className={`flex-1 py-2 rounded-xl border text-sm transition-colors ${
                  activeTab === tab
                    ? "border-[#2e8b5b] text-[#2e8b5b]"
                    : "border-border text-muted-foreground hover:bg-muted/40"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="divide-y border-t">
            {faqs[activeTab].map((f, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between py-4 text-left gap-3"
                >
                  <span className="text-lg font-medium">{f.q}</span>
                  <span className={`text-lg leading-none shrink-0 ${openIndex === i ? "text-[#2e8b5b]" : "text-muted-foreground"}`}>
                    {openIndex === i ? "✕" : "+"}
                  </span>
                </button>
                {openIndex === i && (
                  <p className="text-sm text-muted-foreground pb-4 leading-relaxed">{f.a}</p>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between py-5 border-t mt-1">
            <div>
              <p className="text-sm font-medium">Do you have other questions?</p>
              <p className="text-xs text-muted-foreground mt-0.5">Contact us through our contact form.</p>
            </div>
            <Link
              to="/contact"
              className="flex items-center gap-2 bg-[#2e8b5b] text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-[#1a3a5c] transition-colors"
            >
              <PhoneCall className="h-4 w-4" /> Contact us
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Students in classroom at G-Academy" className="h-full w-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-linear-to-r from-[oklch(0.2_0.08_260/0.92)] via-[oklch(0.25_0.1_258/0.78)] to-[oklch(0.3_0.12_250/0.55)]" />
        </div>
        <div className="relative container mx-auto px-4 py-24 md:py-32 lg:py-40">
          <div className="max-w-3xl text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-xs font-medium animate-fade-in">
              <Sparkles className="h-3.5 w-3.5" /> Admissions Open · Limited Seats
            </span>
            <h1 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight text-balance animate-fade-up">
              G-Academy – <span className="text-primary-glow">Excellence</span> in Education
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/85 max-w-2xl animate-fade-up" style={{ animationDelay: "0.1s" }}>
              Offline coaching for High School, O Level, A Level & University students.
            </p>
            <p className="mt-3 text-sm md:text-base text-white/75 animate-fade-up" style={{ animationDelay: "0.15s" }}>
              All Subjects · Experienced Faculty · Proven Results
            </p>
            <div className="mt-8 flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 shadow-elegant">
                <Link to="/admissions">Apply for Admission <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/40 bg-white/10 backdrop-blur text-white hover:bg-white/20">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="relative py-24 bg-[#1a3a5c] overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-white" />
        <div className="relative container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-end">
            {highlights.map((h, i) => (
              <div
                key={h.title}
                className={`bg-white shadow-xl px-7 py-10 text-center relative transition-all duration-300 hover:-translate-y-2 ${
                  i % 2 === 0 ? "lg:mt-16" : ""
                }`}
              >
                <div className="mx-auto mb-6 h-16 w-16 rounded-full bg-primary flex items-center justify-center text-white shadow-md">
                  <h.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold tracking-[3px] uppercase text-foreground">{h.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{h.desc}</p>
                <Link
                  to="/about"
                  className="mt-6 inline-block text-sm font-semibold tracking-[2px] uppercase border-b-2 border-primary hover:text-primary transition-colors"
                >
                  More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-16 md:py-24 overflow-hidden">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">About G-Academy</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-balance leading-tight">
              A trusted name in offline academic coaching
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              G-Academy is dedicated to delivering quality, concept-based education for school, college and university students. With experienced faculty, small class sizes and a focused offline environment, we help students build strong foundations and achieve their best results.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 max-w-md">
              {[
                { icon: Target, label: "Goal-driven" },
                { icon: HeartHandshake, label: "Student-first" },
              ].map((f) => (
                <div key={f.label} className="flex items-center gap-3">
                  <span className="h-10 w-10 grid place-items-center rounded-lg bg-primary/10 text-primary">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <span className="font-medium">{f.label}</span>
                </div>
              ))}
            </div>
            <Button asChild className="mt-8 bg-gradient-primary">
              <Link to="/about">
                Read More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="relative flex justify-center items-center py-12">
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 w-4/5 h-[110%] bg-[#1e3a34] -z-10"
              style={{ clipPath: "ellipse(45% 50% at 30% 50%)" }}
            />
            <div
              className="absolute left-[-5%] bottom-[15%] w-32 h-32 opacity-30 -z-10"
              style={{ backgroundImage: "radial-gradient(#000 10%, transparent 10%)", backgroundSize: "10px 10px" }}
            />
            <div
              className="relative w-full aspect-square md:aspect-video lg:aspect-square max-w-lg overflow-hidden bg-white shadow-2xl transition-transform hover:scale-[1.02]"
              style={{ clipPath: 'path("M450,250 C450,388 338,500 200,500 C62,500 0,388 0,250 C0,112 112,0 250,0 C388,0 450,112 450,250 Z")' }}
            >
              <img src={logo} alt="G-Academy Learning" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="py-16 md:py-24 bg-linear-to-b from-muted/20 to-background overflow-hidden">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Our Programs"
            title="Programs for every academic level"
            description="From foundations to advanced exams — we prepare students at every stage."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {programs.map((p, i) => (
              <Card
                key={p.title}
                className="group relative flex flex-col p-8 border-green-950 shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 bg-background/60 backdrop-blur-sm overflow-hidden animate-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/20 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <p.icon className="h-6 w-6" />
                </div>
                <div className="relative z-10 flex flex-col h-full">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground/80 group-hover:text-primary transition-colors">
                    {p.grade}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed grow">{p.desc}</p>
                  <div className="mt-8">
                    <Link
                      to="/programs"
                      className="inline-flex items-center justify-center h-11 px-6 rounded-full bg-secondary text-secondary-foreground font-semibold text-sm group/btn relative overflow-hidden transition-all duration-300 hover:pr-10 hover:bg-primary hover:text-white"
                    >
                      <span className="relative z-10">View Details</span>
                      <ArrowRight className="absolute -right-5 opacity-0 group-hover/btn:right-4 group-hover/btn:opacity-100 transition-all duration-300 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <SectionHeader
            eyebrow="Subjects"
            title="All major subjects under one roof"
            description="Science, Commerce and Arts — taught by subject-specialist faculty."
          />
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
            {levels.map((l) => {
              const c = colorMap[l.color];
              return (
                <div key={l.id} className={`rounded-xl border ring-1 ${c.ring} bg-white dark:bg-zinc-900 px-3 py-3 text-center`}>
                  <span className={`text-xs font-semibold ${c.badge} px-2 py-0.5 rounded-full`}>{l.badge}</span>
                  <p className="mt-1.5 text-sm font-bold text-zinc-800 dark:text-zinc-200">{l.label}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {l.streams.length} stream{l.streams.length > 1 ? "s" : ""}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="flex flex-col gap-4">
            {levels.map((level) => (
              <LevelBlock key={level.id} level={level} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-hero text-primary-foreground p-10 md:p-16 text-center shadow-elegant">
            <div
              className="absolute inset-0 opacity-20 mix-blend-overlay"
              style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 0, transparent 40%), radial-gradient(circle at 80% 80%, white 0, transparent 40%)" }}
            />
            <div className="relative">
              <Clock className="h-10 w-10 mx-auto mb-4 text-white/90" />
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Admissions Open – Limited Seats Available</h2>
              <p className="mt-4 text-white/85 max-w-xl mx-auto">
                Secure your seat for the new session. Our experienced faculty is ready to guide your journey.
              </p>
              <div className="mt-8 flex flex-wrap gap-4 justify-center">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                  <Link to="/admissions">Apply Now</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white/40 bg-white/10 backdrop-blur text-white hover:bg-white/20">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}