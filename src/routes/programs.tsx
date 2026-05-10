import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  GraduationCap, 
  Trophy, 
  Microscope, 
  Building2, 
  Palette, 
  Cpu, 
  ShieldCheck, 
  Apple, 
  Languages, 
  LibraryBig 
} from "lucide-react";

export const Route = createFileRoute("/programs")({
  component: ProgramsPage,
});

const programs = [
  {
    tag: "School Level",
    title: "Matric (Science & Arts)",
    board: "Punjab Board / FBISE",
    icon: Microscope,
    desc: "Foundational academic tracks for secondary school certification.",
    details: [
      "Sciences: Biology/Computer, Physics, Chemistry, Math",
      "Arts: General Science, Civics, Economics, Islamiat",
      "System: Annual Board Examination focus",
    ],
    subjects: ["Physics", "Chemistry", "Biology", "Comp. Science", "General Science", "Civics", "Economics"],
    outcome: "SSC Certification",
  },
  {
    tag: "College Level",
    title: "Intermediate (FSc/FA/ICS)",
    board: "Punjab Board / FBISE",
    icon: BookOpen,
    desc: "Pre-university certification in Engineering, Medical, IT, or Humanities.",
    details: [
      "FSc: Pre-Medical & Pre-Engineering",
      "ICS: Physics/Stats, Math, Computer Science",
      "FA: Psychology, Fine Arts, Sociology, English Lit.",
    ],
    subjects: ["Pre-Med", "Pre-Eng", "ICS", "I.Com", "Arts & Humanities"],
    outcome: "HSSC Certification",
  },
  {
    tag: "Cambridge System",
    title: "O Level / IGCSE",
    board: "Cambridge (CAIE)",
    icon: GraduationCap,
    desc: "International standard education focusing on conceptual breadth.",
    details: [
      "Compulsory: English, Math, Urdu, Islamiyat, Pak Studies",
      "Electives: Physics, Chemistry, Biology, Business, Accounting",
      "Focus: Critical thinking and application-based learning",
    ],
    subjects: ["English Language", "Add Math", "Chemistry", "Accounting", "Sociology"],
    outcome: "Global Secondary Credential",
  },
  {
    tag: "Cambridge Advanced",
    title: "AS & A Level",
    board: "Cambridge (CAIE)",
    icon: Trophy,
    desc: "Deep specialization in chosen subjects for global university entry.",
    details: [
      "AS Level (Year 1) & A2 Level (Year 2)",
      "Subjects: Physics, Law, Psychology, Further Math",
      "University placement guidance included",
    ],
    subjects: ["Physics", "Economics", "Law", "Psychology", "Further Math"],
    outcome: "International University Eligibility",
  },
  {
    tag: "Computing & Tech",
    title: "University: IT Programs",
    board: "HEC Curriculum",
    icon: Cpu,
    desc: "High-demand technical degrees in software and intelligence.",
    details: [
      "BSCS: Computer Science Core",
      "BSAI: Artificial Intelligence & ML",
      "BSSE: Software Engineering",
      "BS Cybersecurity: Network & Data Security",
    ],
    subjects: ["Programming", "DSA", "Machine Learning", "Ethical Hacking", "Software Design"],
    outcome: "Tech Industry Readiness",
  },
  {
    tag: "Social & Applied Sciences",
    title: "University: Specialized BS",
    board: "HEC Curriculum",
    icon: LibraryBig,
    desc: "Professional degrees in health, language, and social sciences.",
    details: [
      "BS HND: Human Nutrition & Dietetics",
      "BS Psychology: Clinical & Behavioral Science",
      "BS Islamiat & BS English: Linguistics & Theology",
    ],
    subjects: ["Clinical Psychology", "Dietetics", "Linguistics", "Islamic Jurisprudence"],
    outcome: "Professional Specialization",
  },
];

function ProgramsPage() {
  useEffect(() => { document.title = "Programs – G-Academy"; }, []);
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-primary font-semibold uppercase text-sm tracking-wide">
            Academic Programs
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Explore Your Future Path
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            From secondary school to specialized university degrees, choose the path that aligns with your career goals.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((p) => {
            const Icon = p.icon;
            return (
              <Card 
                key={p.title} 
                className="group p-6 rounded-2xl bg-white shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border relative overflow-hidden"
              >
                {/* Visual Flair for Hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500" />

                {/* Header / Logo */}
                <div className="flex items-center justify-between mb-4">
                  <div className="h-14 w-14 flex items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                </div>

                {/* Info Section */}
                <div className="relative z-10">
                  <p className="text-[10px] text-primary font-bold uppercase tracking-widest">{p.tag}</p>
                  <p className="text-xs text-gray-400 mb-1">{p.board}</p>
                  <h3 className="text-xl font-bold text-gray-800">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{p.desc}</p>

                  <ul className="mt-4 space-y-2 text-xs text-gray-600">
                    {p.details.map((d) => (
                      <li key={d} className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        {d}
                      </li>
                    ))}
                  </ul>

                  {/* Subjects Chips */}
                  <div className="flex flex-wrap gap-2 mt-5">
                    {p.subjects.map((s) => (
                      <span key={s} className="text-[10px] font-medium px-2 py-1 bg-gray-100 text-gray-600 rounded-md group-hover:bg-primary/5 transition-colors">
                        {s}
                      </span>
                    ))}
                  </div>

                  <p className="mt-5 text-xs font-bold text-green-600 flex items-center">
                    <span className="mr-1">🎯</span> {p.outcome}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 relative z-10">
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white shadow-md">
                    <Link to="/admissions">Apply</Link>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}