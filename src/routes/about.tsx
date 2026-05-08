import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Target,
  Eye,
  Users,
  BookOpen,
  HeartHandshake,
  GraduationCap,
  Lightbulb,
  ShieldCheck,
  Clock,
  TrendingUp,
  MapPin,
  ChevronRight,
  Star,
  Sparkles,
  CheckCircle2,
  ShieldAlert,
  CalendarCheck,
  BadgeCheck,
  School,
  Palette,
  Trophy,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/Section";
import studentsImg from "@/assets/students-group.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us – G-Academy" },
      {
        name: "description",
        content:
          "Learn about G-Academy's mission, vision, faculty and our commitment to academic excellence.",
      },
      { property: "og:title", content: "About G-Academy" },
      {
        property: "og:description",
        content:
          "Mission, vision and the team behind G-Academy's offline coaching.",
      },
    ],
  }),
  component: AboutPage,
});

// ─── Data ─────────────────────────────────────────────────────────────────────

const whatWeOffer = [
  {
    icon: ShieldAlert,
    title: "Safety First",
    text: "A secure, supervised campus environment where students can focus entirely on learning without distraction.",
  },
  {
    icon: CalendarCheck,
    title: "Regular Classes",
    text: "Consistent, well-structured timetables with no unplanned gaps — ensuring complete syllabus coverage every term.",
  },
  {
    icon: BadgeCheck,
    title: "Certified Teachers",
    text: "Every faculty member is subject-qualified, experienced, and trained in concept-first pedagogical methods.",
  },
  {
    icon: School,
    title: "Sufficient Classrooms",
    text: "Purpose-built, well-lit classrooms with a capped student-to-teacher ratio for personalised attention.",
  },
  {
    icon: Palette,
    title: "Creative Lessons",
    text: "Beyond textbooks — visual aids, problem-solving sessions, and real-world examples that make concepts memorable.",
  },
  {
    icon: Trophy,
    title: "Proven Results",
    text: "2+ years of board toppers, district positions and a consistent 95% annual success rate speak for themselves.",
  },
];

const coreValues = [
  {
    icon: Lightbulb,
    title: "Conceptual Clarity",
    text: "We never teach to memorise. Every lesson is built on understanding so knowledge sticks and transfers to unseen problems.",
    gradient: "from-amber-400 via-orange-400 to-yellow-300",
    dotColor: "#f59e0b",
    glow: "rgba(245,158,11,0.35)",
  },
  {
    icon: ShieldCheck,
    title: "Integrity First",
    text: "Honest feedback, fair assessment, and a culture where effort is celebrated as much as results.",
    gradient: "from-emerald-400 via-teal-400 to-cyan-300",
    dotColor: "#10b981",
    glow: "rgba(16,185,129,0.35)",
  },
  {
    icon: HeartHandshake,
    title: "Personal Mentorship",
    text: "Small class sizes mean every student is known by name, not roll number. Teachers intervene early.",
    gradient: "from-sky-400 via-blue-400 to-indigo-400",
    dotColor: "#38bdf8",
    glow: "rgba(56,189,248,0.35)",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    text: "Each year we analyse results, refine our methodology, and incorporate evidence-based pedagogy.",
    gradient: "from-violet-400 via-purple-400 to-fuchsia-400",
    dotColor: "#a78bfa",
    glow: "rgba(167,139,250,0.35)",
  },
  {
    icon: Trophy,
    title: "Excellence",
    text: "We hold every student and teacher to a standard that produces board toppers year after year.",
    gradient: "from-rose-400 via-pink-400 to-red-400",
    dotColor: "#fb7185",
    glow: "rgba(251,113,133,0.35)",
  },
];

// const milestones = [
//   { year: "2010", event: "G-Academy founded with a single Matric Science batch of 18 students." },
//   { year: "2013", event: "Expanded to O Level and A Level streams; first board topper produced." },
//   { year: "2016", event: "Moved to a purpose-built campus with dedicated labs and study halls." },
//   { year: "2019", event: "Crossed 1,000 enrolled students. Launched FSc Pre-Medical programme." },
//   { year: "2022", event: "95% success rate achieved for the third consecutive year." },
//   { year: "2024", event: "2,500+ active learners. 30+ board toppers. Still growing." },
// ];

// const facultyHighlights = [
//   { initial: "SR", name: "Sir Rehman", subject: "Mathematics & Physics", exp: "14 yrs", color: "bg-violet-100 text-violet-700" },
//   { initial: "MA", name: "Ma'am Amina", subject: "Biology & Chemistry", exp: "11 yrs", color: "bg-emerald-100 text-emerald-700" },
//   { initial: "SF", name: "Sir Farhan", subject: "English & General Paper", exp: "9 yrs", color: "bg-sky-100 text-sky-700" },
//   { initial: "MN", name: "Ma'am Nadia", subject: "Accounts & Economics", exp: "12 yrs", color: "bg-amber-100 text-amber-700" },
//   { initial: "SK", name: "Sir Kamran", subject: "Computer Science", exp: "8 yrs", color: "bg-rose-100 text-rose-700" },
//   { initial: "MZ", name: "Ma'am Zainab", subject: "Urdu & Islamiat", exp: "10 yrs", color: "bg-indigo-100 text-indigo-700" },
// ];

// ─── Why Choose Us items (6 segments on the fan) ──────────────────────────────

const whyItems = [
  { icon: School, label: "Modern Campus", desc: "Purpose-built classrooms, labs and study halls designed for deep focus." },
  { icon: Palette, label: "Creative Teaching", desc: "Visual aids and interactive sessions that make concepts unforgettable." },
  { icon: BadgeCheck, label: "Expert Faculty", desc: "Subject specialists with 5-12 years of experience and proven results." },
  { icon: CalendarCheck, label: "Structured Schedule", desc: "Reliable timetables ensure full syllabus completion every single term." },
  { icon: TrendingUp, label: "Proven Results", desc: "95% success rate, 30+ board toppers across 2+ years of excellence." },
  { icon: ShieldAlert, label: "Safe Environment", desc: "Supervised, distraction-free campus so every student can perform their best." },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

const toRad = (deg: number) => (deg * Math.PI) / 180;

function arcPath(
  cx: number, cy: number,
  rInner: number, rOuter: number,
  startDeg: number, endDeg: number,
  gap = 2
) {
  const s = toRad(startDeg + gap / 2);
  const e = toRad(endDeg - gap / 2);
  const ix1 = cx + rInner * Math.cos(s), iy1 = cy - rInner * Math.sin(s);
  const ox1 = cx + rOuter * Math.cos(s), oy1 = cy - rOuter * Math.sin(s);
  const ix2 = cx + rInner * Math.cos(e), iy2 = cy - rInner * Math.sin(e);
  const ox2 = cx + rOuter * Math.cos(e), oy2 = cy - rOuter * Math.sin(e);
  const lg = endDeg - startDeg > 180 ? 1 : 0;
  return `M${ix1},${iy1} A${rInner},${rInner} 0 ${lg} 0 ${ix2},${iy2} L${ox2},${oy2} A${rOuter},${rOuter} 0 ${lg} 1 ${ox1},${oy1}Z`;
}

function pt(cx: number, cy: number, r: number, deg: number) {
  const a = toRad(deg);
  return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) };
}

// ─── Core Values Infographic ─────────────────────────────────────────────────

function CoreValuesInfographic() {
  return (
    <div className="w-full overflow-x-auto pb-4">
      <div style={{ minWidth: 700 }}>
        <div className="flex items-end justify-center px-16" style={{ height: 32 }}>
          <div className="relative w-full flex justify-between items-end" style={{ height: 32 }}>
            <div className="absolute top-0 left-[10%] right-[10%] border-t-2 border-dashed" style={{ borderColor: "rgba(255,255,255,0.15)" }} />
            {coreValues.map((_, i) => (
              <div key={i} className="border-l-2 border-dashed" style={{ borderColor: "rgba(255,255,255,0.15)", height: 32, width: 1 }} />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-around px-8">
          {coreValues.map((v) => (
            <div key={v.title} className="flex flex-col items-center group">
              <div className={`h-22.5 w-22.5 rounded-full bg-linear-to-br ${v.gradient} p-[3.5px] transition-transform duration-300 group-hover:scale-105`} style={{ boxShadow: `0 0 28px 6px ${v.glow}` }}>
                <div className="h-full w-full rounded-full flex items-center justify-center" style={{ background: "#1e2438" }}>
                  <v.icon className="h-9 w-9 text-white/90" strokeWidth={1.4} />
                </div>
              </div>
              <div className="mt-2 border-l-2 border-dashed" style={{ height: 20, borderColor: "rgba(255,255,255,0.15)" }} />
              <div style={{ width: 0, height: 0, borderLeft: "7px solid transparent", borderRight: "7px solid transparent", borderTop: `10px solid ${v.dotColor}` }} />
              <div className="mt-2 h-3 w-3 rounded-full" style={{ backgroundColor: v.dotColor, boxShadow: `0 0 10px 3px ${v.glow}` }} />
            </div>
          ))}
        </div>
        <div className="flex justify-around px-4 mt-6">
          {coreValues.map((v) => (
            <div key={v.title} className="flex-1 px-3 text-center max-w-40">
              <h3 className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color: v.dotColor }}>{v.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Why Choose G-Academy — Semicircular Fan Infographic ─────────────────────

function WhyChooseFan() {
  const CX = 460;   // centre-x (shifted right to give label space on left)
  const CY = 390;   // centre-y (at the bottom of the SVG)
  const R_IN = 115; // inner hollow radius
  const R_OUT = 250; // outer arc radius
  const R_ARR = 285; // where the arrow tip finishes
  const R_LBL = 322; // where labels start
  const N = whyItems.length; // 6
  const SEG = 180 / N;       // 30° each

  // mid-angle of segment i (degrees, 0=right, 180=left, measured from +x)
  const mid = (i: number) => 180 - SEG * i - SEG / 2;

  // shade per segment: darker on edges, brighter in centre
  const shades = ["#2e8b5b", "#1a3a5c", "#2e8b5b", "#1a3a5c", "#2e8b5b", "#1a3a5c"];

  const SVG_W = 920;
  const SVG_H = 420;

  return (
    <svg width="100%" viewBox={`0 0 ${SVG_W} ${SVG_H}`} xmlns="http://www.w3.org/2000/svg">
      {/* ── Segments + arrowhead tails ── */}
      {whyItems.map((item, i) => {
        const startDeg = 180 - SEG * i;
        const endDeg = startDeg - SEG;
        const mDeg = mid(i);
        const mRad = toRad(mDeg);

        // points on mid-ray
        const outerTip = pt(CX, CY, R_ARR, mDeg);
        const outerEdge = pt(CX, CY, R_OUT, mDeg);

        // arrowhead: equilateral-ish triangle pointing outward
        const AH = 22; // arrow height along radial direction
        const AW = 11; // half-width perpendicular
        const perpX = -Math.sin(mRad) * AW;
        const perpY = Math.cos(mRad) * AW; // note: SVG y is flipped
        const baseX = outerTip.x - Math.cos(mRad) * AH;
        const baseY = outerTip.y + Math.sin(mRad) * AH;

        // connector band between outer arc edge and arrow base
        const BAND = 4; // half-width of the band
        const bpX = -Math.sin(mRad) * BAND;
        const bpY = Math.cos(mRad) * BAND;

        // badge (number) position on segment face
        const badgePt = pt(CX, CY, (R_IN + R_OUT) / 2 - 18, mDeg);
        // icon position on segment face
        const iconPt = pt(CX, CY, (R_IN + R_OUT) / 2 + 16, mDeg);

        const col = shades[i];

        return (
          <g key={item.label}>
            {/* Main arc segment */}
            <path d={arcPath(CX, CY, R_IN, R_OUT, endDeg, startDeg, 2.5)} fill={col} stroke="white" strokeWidth="1.5" />

            {/* Connector band from arc to arrow */}
            <polygon
              points={`
                ${outerEdge.x + bpX},${outerEdge.y - bpY}
                ${outerEdge.x - bpX},${outerEdge.y + bpY}
                ${baseX - bpX},${baseY + bpY}
                ${baseX + bpX},${baseY - bpY}
              `}
              fill={col}
            />

            {/* Arrow tip */}
            <polygon
              points={`${outerTip.x},${outerTip.y} ${baseX + perpX},${baseY - perpY} ${baseX - perpX},${baseY + perpY}`}
              fill={col}
            />

            {/* Number badge */}
            <circle cx={badgePt.x} cy={badgePt.y} r={14} fill="white" fillOpacity="0.15" />
            <text x={badgePt.x} y={badgePt.y} textAnchor="middle" dominantBaseline="central" fill="white" fontSize="11" fontWeight="700" fontFamily="inherit">
              {String(i + 1).padStart(2, "0")}
            </text>

            {/* Lucide icon via foreignObject */}
            <foreignObject x={iconPt.x - 11} y={iconPt.y - 11} width="22" height="22" style={{ overflow: "visible" }}>
              <div style={{ width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.92)" }}>
                <item.icon size={17} strokeWidth={2.2} />
              </div>
            </foreignObject>
          </g>
        );
      })}

      {/* ── Centre disk ── */}
      <circle cx={CX} cy={CY} r={R_IN - 8} fill="white" fillOpacity="0.07" />
      <circle cx={CX} cy={CY} r={R_IN - 8} fill="none" stroke="white" strokeWidth="1" opacity="0.25" />
      <text x={CX} y={CY - 16} textAnchor="middle" fill="white" fontSize="14" fontWeight="700" fontFamily="inherit" opacity="0.85">Why Choose</text>
      <text x={CX} y={CY + 8} textAnchor="middle" fill="white" fontSize="18" fontWeight="800" fontFamily="inherit">G-Academy</text>

      {/* ── Labels (outside arrows) ── */}
      {whyItems.map((item, i) => {
        const mDeg = mid(i);
        const lp = pt(CX, CY, R_LBL, mDeg);
        const dotPt = pt(CX, CY, R_ARR + 8, mDeg);
        // text-anchor: left half of arc → end, right half → start
        const anchor = mDeg > 95 ? "end" : mDeg < 85 ? "start" : "middle";
        const nudge = anchor === "end" ? -4 : anchor === "start" ? 4 : 0;
        const lx = lp.x + nudge;

        return (
          <g key={`lbl-${i}`}>
            <circle cx={dotPt.x} cy={dotPt.y} r="2.5" fill="white" opacity="0.55" />
            <text x={lx} y={lp.y - 7} textAnchor={anchor} fill="white" fontSize="12" fontWeight="700" fontFamily="inherit" opacity="0.95">{item.label}</text>
            <text x={lx} y={lp.y + 9} textAnchor={anchor} fill="white" fontSize="9.5" fontFamily="inherit" opacity="0.5">{item.desc.substring(0, 38)}{item.desc.length > 38 ? "…" : ""}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

function AboutPage() {
  return (
    <>
      <PageHero
        title="About G-Academy"
        description="A community of educators and learners united by one goal — exceptional academic results, built on genuine understanding."
      />

      {/* ── Who We Are ──────────────────────────────────────── */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative group">
              <img src={studentsImg} alt="Students studying at G-Academy" loading="lazy" width={1600} height={1024}
                className="rounded-2xl shadow-elegant w-full object-cover aspect-4/3 transition-transform duration-500 group-hover:scale-[1.02]" />
              <div className="absolute -bottom-5 -right-4 md:-right-8 bg-background border border-border/60 rounded-2xl px-5 py-4 shadow-card animate-fade-up flex items-center gap-3">
                <span className="h-10 w-10 rounded-xl bg-primary/10 text-primary grid place-items-center shrink-0"><Star className="h-5 w-5" /></span>
                <div>
                  <div className="text-2xl font-extrabold leading-none">95%</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Annual success rate</div>
                </div>
              </div>
              <div className="absolute -top-4 -left-4 md:-left-6 bg-primary text-primary-foreground rounded-2xl px-4 py-3 shadow-lg animate-fade-up flex items-center gap-2">
                <Clock className="h-4 w-4 opacity-80" />
                <span className="text-sm font-bold">2+ Years</span>
              </div>
            </div>
            <div className="animate-fade-up">
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">Our Story</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold text-balance leading-tight">Who we are</h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Founded over 2 years ago, G-Academy has quickly become a trusted name in offline education, helping students achieve academic success through quality teaching and personal attention. We proudly provide coaching for High School, Matric, Intermediate, O Level, A Level and University students — all under one roof.
              </p>

              <p className="mt-4 text-muted-foreground leading-relaxed">
                At G-Academy, we believe true learning happens in a focused classroom environment where students can directly interact with experienced teachers, ask questions confidently, and build strong concepts step by step.
              </p>

              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our experienced faculty, structured test system, regular assessments, and student-centered approach help learners improve academically while building confidence and discipline for future success.
              </p>

              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our goal is simple — to create a supportive and motivating environment where every student can learn, grow, and excel.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/programs"><Button className="gap-2">Explore Programmes <ChevronRight className="h-4 w-4" /></Button></Link>
                <Link to="/contact"><Button variant="outline" className="gap-2">Visit Us <MapPin className="h-4 w-4" /></Button></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What We Offer ────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-muted/40">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start max-w-6xl mx-auto">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">What We Provide</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold text-balance leading-tight mb-3">What We Offer</h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-md">
                G-Academy is built around six pillars that together create the conditions every student needs to reach their potential.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {whatWeOffer.map((item, i) => (
                  <div key={item.title} className="flex items-start gap-4 animate-fade-up group" style={{ animationDelay: `${i * 0.07}s` }}>
                    <span className="h-12 w-12 shrink-0 rounded-full bg-primary text-primary-foreground grid place-items-center shadow-md group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-sm text-foreground">{item.title}</h3>
                      <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:pl-8 lg:border-l border-border/60">
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">Welcome</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold text-balance leading-tight">Welcome to G-Academy</h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                At G-Academy, we believe every student can achieve success with the right guidance, supportive environment, and experienced teachers. For the past 2+ years, we have been helping students strengthen concepts, improve confidence, and achieve better academic results.
              </p>

              <p className="mt-4 text-muted-foreground leading-relaxed">
                We focus on quality education through disciplined classrooms, regular assessments, and personal attention. Our balanced batch sizes allow teachers to understand each student's strengths and weaknesses and provide guidance accordingly.
              </p>

              <p className="mt-4 text-muted-foreground leading-relaxed">
                Whether you are preparing for Matric, Intermediate, O Level, A Level, or University studies, G-Academy provides a professional and motivating learning environment designed to support your academic journey and future goals.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/enroll"><Button className="gap-2">Enroll Now <ChevronRight className="h-4 w-4" /></Button></Link>
                <Link to="/programs"><Button variant="outline" className="gap-2">Our Programmes <BookOpen className="h-4 w-4" /></Button></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ─────────────────────────────────── */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">Purpose</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Mission & Vision</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-8 hover-lift shadow-card border-border/60 group transition-all duration-300 hover:border-primary/30 hover:shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <span className="h-12 w-12 grid place-items-center rounded-xl bg-gradient-primary text-primary-foreground mb-5 group-hover:scale-110 transition-transform duration-300"><Target className="h-6 w-6" /></span>
              <h3 className="text-xl font-bold mb-3">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">To deliver concept-based, student-centred education that builds genuine understanding, academic confidence, and the skills needed to excel in examinations and beyond.</p>
              <ul className="mt-4 space-y-2">
                {["Clarity over memorisation", "Rigour with compassion", "Results that last"].map((pt) => (
                  <li key={pt} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />{pt}
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-8 hover-lift shadow-card border-border/60 group transition-all duration-300 hover:border-primary/30 hover:shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <span className="h-12 w-12 grid place-items-center rounded-xl bg-gradient-primary text-primary-foreground mb-5 group-hover:scale-110 transition-transform duration-300"><Eye className="h-6 w-6" /></span>
              <h3 className="text-xl font-bold mb-3">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">To be recognised as the most trusted offline academy in Pakistan — synonymous with academic excellence, ethical teaching, and the consistent production of high achievers.</p>
              <ul className="mt-4 space-y-2">
                {["Every student achieves their best", "A faculty that keeps learning", "A campus that feels like home"].map((pt) => (
                  <li key={pt} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />{pt}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* ── Core Values — Dark Infographic ───────────────────── */}
      <section className="py-16 md:py-24 relative overflow-hidden bg-green-950">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-14">
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>What We Stand For</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-widest" style={{ color: "#ffffff" }}>CORE VALUES</h2>
            <p className="mt-3 text-sm max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.38)" }}>These aren't slogans on a wall. They're observable in every class, every conversation, and every result.</p>
          </div>
          <CoreValuesInfographic />
        </div>
      </section>

      {/* ── Why Choose G-Academy — Fan Infographic ───────────── */}
      <section className="py-16 md:py-20 relative overflow-hidden bg-white">
        {/* subtle dot grid */}
        <div className="absolute inset-0 pointer-events-none opacity-80" style={{ backgroundImage: "radial-gradient(circle, rgba(20,10,10,0.08) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

        <div className="container mx-auto px-2 relative">
          {/* Header */}
          <div className="text-center mb-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-black">Our Strengths</span>
            <h2 className="mt-2 text-4xl md:text-5xl font-extrabold text-foreground">
              Why Choose <span className="text-black">Us</span>
            </h2>
            <p className="mt-3 text-sm text-muted-foreground max-w-md mx-auto">
              Six reasons families across Pakistan trust G-Academy year after year.
            </p>
          </div>

          {/* Fan SVG — placed on a light rounded card */}
          <div className="rounded-2xl overflow-hidden shadow-elegant animate-fade-up" style={{ background: "linear-gradient(135deg, #141726 0%, #1b2037 50%, #141726 100%)" }}>
            <WhyChooseFan />
          </div>

          {/* Below-fan cards (same 6 items as labels, for mobile clarity) */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10 max-w-5xl mx-auto">
            {whyItems.map((item, i) => (
              <div key={item.label} className="flex items-start gap-3 p-4 rounded-xl border border-green-700 bg-background shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 animate-fade-up group" style={{ animationDelay: `${i * 0.06}s` }}>
                <span className="h-9 w-9 shrink-0 rounded-full bg-green-700 text-white grid place-items-center text-xs font-bold group-hover:scale-110 transition-transform duration-200">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-semibold text-sm">{item.label}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Journey / Timeline ───────────────────────────────── */}
      {/* <section className="py-16 md:py-24 bg-muted/40">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">Since 2010</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Our journey</h2>
          </div>
          <div className="relative">
            <div className="absolute left-5.5 top-2 bottom-2 w-px bg-border" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={m.year} className="flex gap-5 items-start animate-fade-up group" style={{ animationDelay: `${i * 0.09}s` }}>
                  <div className="h-11 w-11 rounded-full bg-background border-2 border-primary/30 group-hover:border-primary flex items-center justify-center shrink-0 z-10 transition-colors duration-300">
                    <span className="text-xs font-bold text-primary">{m.year.slice(2)}</span>
                  </div>
                  <div className="pt-1.5">
                    <span className="text-xs font-semibold text-primary">{m.year}</span>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-200">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* ── Faculty ──────────────────────────────────────────── */}
      {/* <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">The People Behind the Results</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Meet our faculty</h2>
            <p className="mt-4 text-muted-foreground">Each teacher brings deep subject expertise and a genuine passion for seeing students succeed — not just pass.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {facultyHighlights.map((f, i) => (
              <Card key={f.name} className="p-5 border-border/60 shadow-card hover-lift animate-fade-up group transition-all duration-300 hover:shadow-xl" style={{ animationDelay: `${i * 0.07}s` }}>
                <div className="flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-full ${f.color} flex items-center justify-center font-bold text-sm shrink-0 group-hover:scale-110 transition-transform duration-300`}>{f.initial}</div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm">{f.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{f.subject}</p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" /> {f.exp} experience</span>
                  <GraduationCap className="h-4 w-4 text-primary opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
              </Card>
            ))}
          </div>
          <p className="text-center mt-8 text-sm text-muted-foreground">+ 12 more subject specialists across all programmes</p>
        </div>
      </section> */}

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <div className="bg-gradient-primary rounded-2xl px-8 py-12 md:py-16 shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 20% 80%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
            <Sparkles className="h-10 w-10 mx-auto text-primary-foreground/70 mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground relative">Become part of the G-Academy family</h2>
            <p className="mt-3 text-primary-foreground/80 max-w-xl mx-auto relative">Admissions for the next academic session are open. Seats fill fast — enquire today to secure your place.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center relative">
              <Link to="/enroll">
                <Button size="lg" className="bg-background text-foreground hover:bg-background/90 font-semibold gap-2">Apply Now <ChevronRight className="h-4 w-4" /></Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="ghost" className="border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold gap-2">Contact Us <MapPin className="h-4 w-4" /></Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}