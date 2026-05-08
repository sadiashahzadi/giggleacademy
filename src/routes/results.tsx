// import { createFileRoute } from "@tanstack/react-router";
// import {
//   Trophy,
//   Star,
//   Award,
//   TrendingUp,
//   Users,
//   BookOpen,
//   Medal,
//   ChevronRight,
//   Sparkles,
//   GraduationCap,
//   Target,
//   BarChart3,
// } from "lucide-react";
// import { Card } from "@/components/ui/card";
// import { PageHero } from "@/components/Section";

// export const Route = createFileRoute("/results")({
//   head: () => ({
//     meta: [
//       { title: "Results – G-Academy" },
//       {
//         name: "description",
//         content:
//           "G-Academy academic achievements: 95% success rate, A/A* grades and board toppers.",
//       },
//       { property: "og:title", content: "Results at G-Academy" },
//       {
//         property: "og:description",
//         content:
//           "Top grades, board toppers and consistent academic excellence.",
//       },
//     ],
//   }),
//   component: ResultsPage,
// });

// const stats = [
//   {
//     number: "95%",
//     label: "Success Rate",
//     sub: "Across all programs",
//     icon: TrendingUp,
//     color: "text-emerald-600",
//     bg: "bg-emerald-50",
//     border: "border-emerald-100",
//   },
//   {
//     number: "120+",
//     label: "A / A* Grades",
//     sub: "This academic year",
//     icon: Star,
//     color: "text-amber-600",
//     bg: "bg-amber-50",
//     border: "border-amber-100",
//   },
//   {
//     number: "30+",
//     label: "Board Toppers",
//     sub: "District & province level",
//     icon: Trophy,
//     color: "text-violet-600",
//     bg: "bg-violet-50",
//     border: "border-violet-100",
//   },
//   {
//     number: "2,500+",
//     label: "Enrolled",
//     sub: "Active learners",
//     icon: Users,
//     color: "text-sky-600",
//     bg: "bg-sky-50",
//     border: "border-sky-100",
//   },
// ];

// const toppers = [
//   {
//     name: "Ayesha Tariq",
//     achievement: "A* in 8 Subjects",
//     program: "O Level",
//     rank: "1",
//     highlight: true,
//   },
//   {
//     name: "Hamza Ali",
//     achievement: "Top in City",
//     program: "Matric Science",
//     rank: "2",
//     highlight: false,
//   },
//   {
//     name: "Zara Khan",
//     achievement: "A* A* A",
//     program: "A Level",
//     rank: "3",
//     highlight: false,
//   },
//   {
//     name: "Bilal Hussain",
//     achievement: "1st Position",
//     program: "FSc Pre-Medical",
//     rank: "4",
//     highlight: false,
//   },
//   {
//     name: "Mariam Sheikh",
//     achievement: "Distinction",
//     program: "Inter Commerce",
//     rank: "5",
//     highlight: false,
//   },
//   {
//     name: "Omar Raza",
//     achievement: "A* in Maths & Physics",
//     program: "O Level",
//     rank: "6",
//     highlight: false,
//   },
// ];

// const programs = [
//   {
//     name: "O Level",
//     icon: BookOpen,
//     passRate: "97%",
//     topGrade: "A*",
//     toppers: 12,
//   },
//   {
//     name: "A Level",
//     icon: GraduationCap,
//     passRate: "95%",
//     topGrade: "A*",
//     toppers: 8,
//   },
//   {
//     name: "Matric Science",
//     icon: Target,
//     passRate: "94%",
//     topGrade: "990/1100",
//     toppers: 6,
//   },
//   {
//     name: "FSc Pre-Medical",
//     icon: BarChart3,
//     passRate: "96%",
//     topGrade: "1080/1100",
//     toppers: 7,
//   },
// ];

// const pillars = [
//   {
//     icon: Star,
//     title: "Consistent Excellence",
//     text: "Year after year, G-Academy delivers top-tier results across O Level, A Level, Matric, and Intermediate — with no dip in quality or commitment.",
//   },
//   {
//     icon: Award,
//     title: "Recognized Distinctions",
//     text: "Our learners regularly earn board positions, provincial honours, and subject distinctions — backed by rigorous preparation and expert faculty.",
//   },
//   {
//     icon: Medal,
//     title: "Holistic Development",
//     text: "Beyond grades, we build confident communicators and critical thinkers. Our results reflect character as much as academic performance.",
//   },
//   {
//     icon: Sparkles,
//     title: "Data-Driven Teaching",
//     text: "Every outcome is tracked, analysed, and used to sharpen teaching strategies — ensuring each cohort outperforms the last.",
//   },
// ];

// function RankBadge({ rank }: { rank: string }) {
//   const map: Record<string, string> = {
//     "1": "bg-amber-400 text-amber-950",
//     "2": "bg-slate-300 text-slate-800",
//     "3": "bg-orange-300 text-orange-900",
//   };
//   return (
//     <span
//       className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${map[rank] ?? "bg-muted text-muted-foreground"}`}
//     >
//       {rank}
//     </span>
//   );
// }

// function ResultsPage() {
//   return (
//     <>
//       <PageHero
//         title="Our Results Speak for Themselves"
//         description="Year after year, G-Academy graduates claim top positions across every major examination board in Pakistan."
//       />

//       {/* ── Stats Grid ───────────────────────────────────────── */}
//       <section className="py-16 md:py-24">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//             {stats.map((s, i) => (
//               <Card
//                 key={s.label}
//                 className={`p-6 md:p-8 hover-lift shadow-card border animate-fade-up ${s.border}`}
//                 style={{ animationDelay: `${i * 0.08}s` }}
//               >
//                 <div
//                   className={`h-11 w-11 rounded-xl ${s.bg} ${s.color} flex items-center justify-center mb-4`}
//                 >
//                   <s.icon className="h-5 w-5" />
//                 </div>
//                 <div
//                   className={`text-3xl md:text-4xl font-extrabold tracking-tight ${s.color}`}
//                 >
//                   {s.number}
//                 </div>
//                 <div className="mt-1 font-semibold text-sm text-foreground">
//                   {s.label}
//                 </div>
//                 <div className="mt-0.5 text-xs text-muted-foreground">
//                   {s.sub}
//                 </div>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── Programme Breakdown ──────────────────────────────── */}
//       <section className="py-16 md:py-24 bg-muted/40">
//         <div className="container mx-auto px-4">
//           <div className="text-center max-w-2xl mx-auto mb-12">
//             <span className="text-xs font-semibold tracking-widest uppercase text-primary">
//               By Programme
//             </span>
//             <h2 className="mt-3 text-3xl md:text-4xl font-bold">
//               Excellence across every track
//             </h2>
//             <p className="mt-4 text-muted-foreground">
//               Our results aren't concentrated in one stream — every programme
//               maintains exceptional pass rates and top-grade proportions.
//             </p>
//           </div>

//           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
//             {programs.map((p, i) => (
//               <Card
//                 key={p.name}
//                 className="p-6 hover-lift shadow-card border-border/60 bg-background animate-fade-up"
//                 style={{ animationDelay: `${i * 0.07}s` }}
//               >
//                 <div className="flex items-center gap-3 mb-5">
//                   <span className="h-10 w-10 grid place-items-center rounded-xl bg-primary/10 text-primary shrink-0">
//                     <p.icon className="h-5 w-5" />
//                   </span>
//                   <h3 className="font-semibold text-sm leading-tight">
//                     {p.name}
//                   </h3>
//                 </div>
//                 <div className="space-y-3">
//                   <div className="flex items-center justify-between">
//                     <span className="text-xs text-muted-foreground">
//                       Pass Rate
//                     </span>
//                     <span className="text-sm font-bold text-emerald-600">
//                       {p.passRate}
//                     </span>
//                   </div>
//                   <div className="w-full bg-muted rounded-full h-1.5">
//                     <div
//                       className="bg-emerald-500 h-1.5 rounded-full"
//                       style={{ width: p.passRate }}
//                     />
//                   </div>
//                   <div className="flex items-center justify-between pt-1 border-t border-border/40">
//                     <span className="text-xs text-muted-foreground">
//                       Top grade
//                     </span>
//                     <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-100">
//                       {p.topGrade}
//                     </span>
//                   </div>
//                   <div className="flex items-center justify-between">
//                     <span className="text-xs text-muted-foreground">
//                       Toppers
//                     </span>
//                     <span className="text-xs font-semibold">{p.toppers}</span>
//                   </div>
//                 </div>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── High Achievers ───────────────────────────────────── */}
//       <section className="py-16 md:py-24">
//         <div className="container mx-auto px-4">
//           <div className="text-center max-w-2xl mx-auto mb-12">
//             <span className="text-xs font-semibold tracking-widest uppercase text-primary">
//               High Achievers
//             </span>
//             <h2 className="mt-3 text-3xl md:text-4xl font-bold">
//               Celebrating our top performers
//             </h2>
//             <p className="mt-4 text-muted-foreground">
//               These individuals represent the dedication, discipline, and
//               ambition that define the G-Academy experience.
//             </p>
//           </div>

//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
//             {toppers.map((t, i) => (
//               <Card
//                 key={t.name}
//                 className={`p-5 hover-lift shadow-card animate-fade-up ${
//                   t.highlight
//                     ? "border-amber-200 bg-amber-50/50"
//                     : "border-border/60 bg-background"
//                 }`}
//                 style={{ animationDelay: `${i * 0.06}s` }}
//               >
//                 <div className="flex items-center gap-3">
//                   <RankBadge rank={t.rank} />
//                   <div className="min-w-0">
//                     <h3 className="font-semibold text-sm truncate">{t.name}</h3>
//                     <p className="text-xs text-muted-foreground mt-0.5">
//                       {t.program}
//                     </p>
//                   </div>
//                   {t.highlight && (
//                     <Trophy className="h-4 w-4 text-amber-500 ml-auto shrink-0" />
//                   )}
//                 </div>
//                 <div className="mt-3 pt-3 border-t border-border/40 flex items-center justify-between">
//                   <span className="text-xs font-medium text-primary bg-primary/8 px-2.5 py-1 rounded-md">
//                     {t.achievement}
//                   </span>
//                   <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
//                 </div>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── Why Our Results ──────────────────────────────────── */}
//       <section className="py-16 md:py-24 bg-muted/40">
//         <div className="container mx-auto px-4">
//           <div className="text-center max-w-2xl mx-auto mb-12">
//             <span className="text-xs font-semibold tracking-widest uppercase text-primary">
//               Behind the Numbers
//             </span>
//             <h2 className="mt-3 text-3xl md:text-4xl font-bold">
//               Why our results are consistent
//             </h2>
//           </div>

//           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
//             {pillars.map((b, i) => (
//               <Card
//                 key={b.title}
//                 className="p-6 md:p-7 hover-lift shadow-card border-border/60 animate-fade-up"
//                 style={{ animationDelay: `${i * 0.07}s` }}
//               >
//                 <span className="h-11 w-11 grid place-items-center rounded-xl bg-primary/10 text-primary mb-4">
//                   <b.icon className="h-5 w-5" />
//                 </span>
//                 <h3 className="text-base font-bold mb-2">{b.title}</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   {b.text}
//                 </p>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── CTA Banner ───────────────────────────────────────── */}
//       <section className="py-16 md:py-20">
//         <div className="container mx-auto px-4 max-w-3xl text-center">
//           <div className="bg-gradient-primary rounded-2xl px-8 py-12 md:py-16 shadow-lg">
//             <Trophy className="h-10 w-10 mx-auto text-primary-foreground/80 mb-4" />
//             <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground">
//               Ready to write your own success story?
//             </h2>
//             <p className="mt-3 text-primary-foreground/80 max-w-xl mx-auto">
//               Join thousands of high achievers who chose G-Academy — and left
//               with grades that opened every door.
//             </p>
//             <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
//               <a
//                 href="/enroll"
//                 className="inline-flex items-center justify-center gap-2 bg-background text-foreground font-semibold px-6 py-3 rounded-xl hover:bg-background/90 transition-colors text-sm"
//               >
//                 Enrol Now <ChevronRight className="h-4 w-4" />
//               </a>
//               <a
//                 href="/contact"
//                 className="inline-flex items-center justify-center gap-2 border border-primary-foreground/30 text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:bg-primary-foreground/10 transition-colors text-sm"
//               >
//                 Talk to an Advisor
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }