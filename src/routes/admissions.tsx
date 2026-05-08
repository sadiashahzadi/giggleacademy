import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardList, FileCheck2, Wallet, Clock, Phone } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/Section";
import { DownloadFeeSheet } from "@/components/DownloadFeeSheet";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      { title: "Admissions – G-Academy" },
      { name: "description", content: "Admissions process, fee structure and class timings at G-Academy. Limited seats available." },
      { property: "og:title", content: "Admissions at G-Academy" },
      { property: "og:description", content: "How to apply, fee structure and class timings." },
    ],
  }),
  component: AdmissionsPage,
});

const steps = [
  { icon: ClipboardList, title: "1. Inquire", desc: "Visit campus or contact us to discuss programs." },
  { icon: FileCheck2, title: "2. Apply", desc: "Fill out the admission form with required documents." },
  { icon: Wallet, title: "3. Pay Fees", desc: "Confirm seat by paying the registration fee." },
  { icon: Clock, title: "4. Start Classes", desc: "Receive timetable and begin your sessions." },
];

const fees = [
  { plan: "High School / Matric", price: "Rs. 1,500", per: "/ month per subject" },
  { plan: "O Level", price: "Rs. 2,500", per: "/ month per subject" },
  { plan: "A Level / Inter", price: "Rs. 3,500", per: "/ month per subject" },
  { plan: "University", price: "Custom", per: "Based on subjects" },
];

const timings = [
  { batch: "Morning In Summer Holidays", time: "10:00 AM – 1:00 PM" },
  { batch: "Afternoon In Winter Holidays", time: "1:00 PM – 4:00 PM" },
  { batch: "Evening In Regular", time: "3:00 PM – 7:00 PM" },
];

function AdmissionsPage() {
  return (
    <>
      <PageHero title="Admissions Open" description="Limited seats available for the new academic session.">
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
          <Link to="/contact">Get in Touch</Link>
        </Button>
      </PageHero>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">Admission Process</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Simple, transparent steps to enroll</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <Card key={s.title} className=" p-6 text-center hover-lift shadow-card border-green-950 animate-fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <span className="mx-auto h-12 w-12 grid place-items-center rounded-xl bg-gradient-primary text-primary-foreground mb-4"><s.icon className="h-6 w-6" /></span>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/40">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">Fee Structure</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Affordable plans for every level</h2>
            <p className="mt-3 text-muted-foreground text-sm">Discounts available for siblings and multi-subject enrollments.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 ">
            {fees.map((f, i) => (
              <Card key={f.plan} className={`p-6 hover-lift border-green-950 animate-fade-up bg-background ${i === 1 ? "ring-2 ring-primary shadow-elegant border-green-950" : "shadow-card"}`} style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="text-sm font-medium text-muted-foreground">{f.plan}</div>
                <div className="mt-3 text-3xl font-bold text-primary">{f.price}</div>
                <div className="mt-1 text-xs text-muted-foreground">{f.per}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">Class Timings</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Flexible batches, six days a week</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-5 justify-center text-center">
            {timings.map((t) => (
              <Card key={t.batch} className="p-6 text-center hover-lift shadow-card border-green-950">
                <div className="text-sm font-semibold text-primary">{t.batch}</div>
                <div className="mt-2 text-lg font-bold">{t.time}</div>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg" className="bg-gradient-primary">
              <Link to="/contact"><Phone className="mr-2 h-4 w-4" />Apply / Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-4">
          <DownloadFeeSheet />
        </div>
      </section>
    </>
  );
}
