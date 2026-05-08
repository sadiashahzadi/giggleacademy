import { createFileRoute } from "@tanstack/react-router";
import {
  Calculator,
  Atom,
  FlaskConical,
  Microscope,
  Languages,
  Code2,
  BarChart3,
  Building2,
  BookOpen,
  Globe,
  Landmark,
  GraduationCap,
  Brain,
  Shield,
  Apple,
  HeartPulse,
  Scroll,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { PageHero } from "@/components/Section";

export const Route = createFileRoute("/subjects")({
  head: () => ({
    meta: [
      { title: "Subjects – G-Academy" },
      {
        name: "description",
        content:
          "All subjects taught at G-Academy across Matric, Intermediate, O/A Level and University programs.",
      },
      { property: "og:title", content: "Subjects at G-Academy" },
      {
        property: "og:description",
        content:
          "Complete subject coverage from Matriculation to BS degree level.",
      },
    ],
  }),
  component: SubjectsPage,
});

/* ─── Data ──────────────────────────────────────────────────────────────── */

const levels = [
  {
    id: "matric",
    label: "Matriculation",
    badge: "Grade 9–10",
    color: "emerald",
    streams: [
      {
        name: "Science Group",
        subjects: [
          { name: "English", icon: Languages },
          { name: "Urdu", icon: BookOpen },
          { name: "Islamiyat", icon: Landmark },
          { name: "Pakistan Studies", icon: Globe },
          { name: "Mathematics", icon: Calculator },
          { name: "Physics", icon: Atom },
          { name: "Chemistry", icon: FlaskConical },
          { name: "Biology / Computer Science", icon: Microscope },
        ],
      },
      {
        name: "Arts / Humanities Group",
        subjects: [
          { name: "English", icon: Languages },
          { name: "Urdu", icon: BookOpen },
          { name: "Islamiyat", icon: Landmark },
          { name: "Pakistan Studies", icon: Globe },
          { name: "General Math", icon: Calculator },
          { name: "General Science", icon: Atom },
          { name: "Civics / Punjabi / Education", icon: GraduationCap },
        ],
      },
    ],
  },
  {
    id: "intermediate",
    label: "Intermediate",
    badge: "Grade 11–12",
    color: "sky",
    streams: [
      {
        name: "Pre-Medical",
        subjects: [
          { name: "English", icon: Languages },
          { name: "Urdu", icon: BookOpen },
          { name: "Islamiyat / Pak Studies", icon: Landmark },
          { name: "Physics", icon: Atom },
          { name: "Chemistry", icon: FlaskConical },
          { name: "Biology", icon: Microscope },
        ],
      },
      {
        name: "Pre-Engineering",
        subjects: [
          { name: "English", icon: Languages },
          { name: "Urdu", icon: BookOpen },
          { name: "Islamiyat / Pak Studies", icon: Landmark },
          { name: "Physics", icon: Atom },
          { name: "Chemistry", icon: FlaskConical },
          { name: "Mathematics", icon: Calculator },
        ],
      },
      {
        name: "ICS (Computer Science)",
        subjects: [
          { name: "English", icon: Languages },
          { name: "Urdu", icon: BookOpen },
          { name: "Physics / Stats / Economics", icon: BarChart3 },
          { name: "Mathematics", icon: Calculator },
          { name: "Computer Science", icon: Code2 },
        ],
      },
      {
        name: "I.Com (Commerce)",
        subjects: [
          { name: "Principles of Accounting", icon: BarChart3 },
          { name: "Principles of Economics", icon: Building2 },
          { name: "Principles of Commerce", icon: Globe },
          { name: "Business Math / Stats", icon: Calculator },
        ],
      },
      {
        name: "FA (Arts)",
        subjects: [
          { name: "English", icon: Languages },
          { name: "Urdu", icon: BookOpen },
          { name: "Islamiyat / Pak Studies", icon: Landmark },
          { name: "Psychology / Sociology / Fine Arts", icon: Brain },
        ],
      },
    ],
  },
  {
    id: "olevel",
    label: "O Level",
    badge: "Cambridge / Edexcel",
    color: "violet",
    streams: [
      {
        name: "Compulsory Core",
        subjects: [
          { name: "English Language", icon: Languages },
          { name: "Mathematics", icon: Calculator },
          { name: "Urdu", icon: BookOpen },
          { name: "Islamiyat", icon: Landmark },
          { name: "Pakistan Studies", icon: Globe },
        ],
      },
      {
        name: "Science Stream",
        subjects: [
          { name: "Physics", icon: Atom },
          { name: "Chemistry", icon: FlaskConical },
          { name: "Biology / Computer Science", icon: Microscope },
        ],
      },
      {
        name: "Business Stream",
        subjects: [
          { name: "Principles of Accounts", icon: BarChart3 },
          { name: "Economics", icon: Building2 },
          { name: "Business Studies", icon: Globe },
        ],
      },
    ],
  },
  {
    id: "alevel",
    label: "A Level",
    badge: "AS & A2",
    color: "amber",
    streams: [
      {
        name: "Pre-Medical",
        subjects: [
          { name: "Biology", icon: Microscope },
          { name: "Chemistry", icon: FlaskConical },
          { name: "Physics", icon: Atom },
        ],
      },
      {
        name: "Pre-Engineering",
        subjects: [
          { name: "Mathematics", icon: Calculator },
          { name: "Physics", icon: Atom },
          { name: "Chemistry", icon: FlaskConical },
        ],
      },
      {
        name: "Computing",
        subjects: [
          { name: "Computer Science", icon: Code2 },
          { name: "Mathematics", icon: Calculator },
          { name: "Physics", icon: Atom },
        ],
      },
      {
        name: "Social Sciences",
        subjects: [
          { name: "Psychology", icon: Brain },
          { name: "Sociology", icon: Globe },
          { name: "Economics", icon: Building2 },
          { name: "Law / Global Perspectives", icon: Landmark },
        ],
      },
    ],
  },
  {
    id: "university",
    label: "University",
    badge: "BS Degrees",
    color: "rose",
    streams: [
      {
        name: "BSCS – Computer Science",
        subjects: [
          { name: "Programming Fundamentals", icon: Code2 },
          { name: "Data Structures & Algorithms", icon: BarChart3 },
          { name: "Operating Systems", icon: Code2 },
          { name: "Theory of Automata", icon: Brain },
          { name: "Database Systems", icon: Globe },
          { name: "Software Engineering", icon: GraduationCap },
        ],
      },
      {
        name: "BSSE – Software Engineering",
        subjects: [
          { name: "Requirements Engineering", icon: Code2 },
          { name: "Software Design & Architecture", icon: Building2 },
          { name: "Software Quality Engineering", icon: Shield },
          { name: "Project Management", icon: BarChart3 },
          { name: "Human-Computer Interaction", icon: Brain },
        ],
      },
      {
        name: "BSAI – Artificial Intelligence",
        subjects: [
          { name: "Artificial Intelligence", icon: Brain },
          { name: "Machine Learning", icon: Code2 },
          { name: "Deep Learning", icon: Atom },
          { name: "Natural Language Processing", icon: Languages },
          { name: "Robotics", icon: GraduationCap },
        ],
      },
      {
        name: "BS Cybersecurity",
        subjects: [
          { name: "Network Security", icon: Shield },
          { name: "Digital Forensics", icon: Code2 },
          { name: "Ethical Hacking", icon: Shield },
          { name: "Cryptography", icon: Landmark },
          { name: "Cyber Laws", icon: Globe },
        ],
      },
      {
        name: "BS Human Nutrition & Dietetics",
        subjects: [
          { name: "Fundamentals of Human Nutrition", icon: Apple },
          { name: "Food Safety", icon: HeartPulse },
          { name: "Clinical Nutrition", icon: Microscope },
          { name: "Public Health Nutrition", icon: Globe },
          { name: "Dietetics", icon: Apple },
        ],
      },
      {
        name: "BS Psychology",
        subjects: [
          { name: "Introduction to Psychology", icon: Brain },
          { name: "Social Psychology", icon: Globe },
          { name: "Abnormal Psychology", icon: HeartPulse },
          { name: "Cognitive Psychology", icon: Brain },
          { name: "Research Methodology", icon: BarChart3 },
        ],
      },
      {
        name: "BS English",
        subjects: [
          { name: "History of English Literature", icon: BookOpen },
          { name: "Linguistics", icon: Languages },
          { name: "Poetry & Drama", icon: Scroll },
          { name: "Literary Criticism", icon: BookOpen },
          { name: "TESOL", icon: GraduationCap },
        ],
      },
      {
        name: "BS Islamiyat",
        subjects: [
          { name: "Ulum-ul-Quran", icon: BookOpen },
          { name: "Ulum-ul-Hadith", icon: Scroll },
          { name: "Islamic Jurisprudence (Fiqh)", icon: Landmark },
          { name: "Comparative Religions", icon: Globe },
          { name: "Seerah of Prophet (PBUH)", icon: Landmark },
        ],
      },
    ],
  },
];

/* ─── Color map ─────────────────────────────────────────────────────────── */
const colorMap: Record<string, { badge: string; dot: string; ring: string; icon: string; header: string }> = {
  emerald: {
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    dot: "bg-emerald-500",
    ring: "ring-emerald-200 dark:ring-emerald-800",
    icon: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400",
    header: "border-emerald-200 dark:border-emerald-800",
  },
  sky: {
    badge: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
    dot: "bg-sky-500",
    ring: "ring-sky-200 dark:ring-sky-800",
    icon: "text-sky-600 bg-sky-50 dark:bg-sky-900/30 dark:text-sky-400",
    header: "border-sky-200 dark:border-sky-800",
  },
  violet: {
    badge: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
    dot: "bg-violet-500",
    ring: "ring-violet-200 dark:ring-violet-800",
    icon: "text-violet-600 bg-violet-50 dark:bg-violet-900/30 dark:text-violet-400",
    header: "border-violet-200 dark:border-violet-800",
  },
  amber: {
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    dot: "bg-amber-500",
    ring: "ring-amber-200 dark:ring-amber-800",
    icon: "text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-400",
    header: "border-amber-200 dark:border-amber-800",
  },
  rose: {
    badge: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
    dot: "bg-rose-500",
    ring: "ring-rose-200 dark:ring-rose-800",
    icon: "text-rose-600 bg-rose-50 dark:bg-rose-900/30 dark:text-rose-400",
    header: "border-rose-200 dark:border-rose-800",
  },
};

/* ─── Accordion Level Block ──────────────────────────────────────────────── */
function LevelBlock({ level }: { level: (typeof levels)[0] }) {
  const [open, setOpen] = useState(false);
  const c = colorMap[level.color];

  return (
    <div
      className={`rounded-2xl border bg-white dark:bg-zinc-900 shadow-sm ring-1 ${c.ring} overflow-hidden transition-shadow hover:shadow-md`}
    >
      {/* Header */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-6 py-5 text-left group"
        aria-expanded={open}
      >
        <div className="flex items-center gap-4">
          <span className={`h-2.5 w-2.5 rounded-full ${c.dot} shrink-0`} />
          <div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
              {level.label}
            </h2>
            <span
              className={`inline-block mt-1 text-xs font-medium px-2.5 py-0.5 rounded-full ${c.badge}`}
            >
              {level.badge}
            </span>
          </div>
        </div>
        <ChevronDown
          className={`h-5 w-5 text-zinc-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Streams */}
      {open && (
        <div className={`border-t ${c.header} divide-y divide-zinc-100 dark:divide-zinc-800`}>
          {level.streams.map((stream) => (
            <div key={stream.name} className="px-6 py-5">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-4">
                {stream.name}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {stream.subjects.map((sub) => (
                  <div
                    key={sub.name}
                    className="flex items-center gap-3 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 px-3.5 py-2.5 hover:bg-white dark:hover:bg-zinc-800 transition-colors"
                  >
                    <span
                      className={`h-8 w-8 shrink-0 grid place-items-center rounded-lg ${c.icon}`}
                    >
                      <sub.icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
                      {sub.name}
                    </span>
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

/* ─── Page ───────────────────────────────────────────────────────────────── */
function SubjectsPage() {
  return (
    <>
      <PageHero
        title="Subjects We Teach"
        description="Comprehensive coverage from Matriculation to BS degree level — Science, Commerce, Arts & Technology."
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-5xl">

          {/* Summary strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-12">
            {levels.map((l) => {
              const c = colorMap[l.color];
              return (
                <div
                  key={l.id}
                  className={`rounded-xl border ring-1 ${c.ring} bg-white dark:bg-zinc-900 px-3 py-3 text-center`}
                >
                  <span className={`text-xs font-semibold ${c.badge} px-2 py-0.5 rounded-full`}>
                    {l.badge}
                  </span>
                  <p className="mt-1.5 text-sm font-bold text-zinc-800 dark:text-zinc-200">
                    {l.label}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {l.streams.length} stream{l.streams.length > 1 ? "s" : ""}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Accordion list */}
          <div className="flex flex-col gap-4">
            {levels.map((level) => (
              <LevelBlock key={level.id} level={level} />
            ))}
          </div>

        </div>
      </section>
    </>
  );
}