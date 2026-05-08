import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, Send } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { PageHero } from "@/components/Section";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact – G-Academy" },
      { name: "description", content: "Get in touch with G-Academy. Visit our campus, call, WhatsApp or send us a message." },
      { property: "og:title", content: "Contact G-Academy" },
      { property: "og:description", content: "Address, phone, WhatsApp and contact form." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Message sent! We'll get back to you shortly.");
      (e.target as HTMLFormElement).reset();
      setSubmitting(false);
    }, 700);
  };

  return (
    <>
      <PageHero title="Get in Touch" description="Have a question? We'd love to hear from you." />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 grid lg:grid-cols-3 gap-6 max-w-6xl">
          {[
            { icon: MapPin, title: "Visit Us", lines: ["Near Mukabbir College, Bhimber Road", "City, Gujrat"] },
            { icon: Phone, title: "Call Us", lines: ["(+92) 313-9111182", "Mon – Sat : 9 AM – 6 PM"] },
            { icon: Mail, title: "Email", lines: ["gacademy@gmail.com"] },
          ].map((c) => (
            <Card key={c.title} className="p-6 hover-lift shadow-card border-border/60">
              <span className="h-12 w-12 grid place-items-center rounded-xl bg-gradient-primary text-primary-foreground mb-4"><c.icon className="h-6 w-6" /></span>
              <h3 className="font-semibold">{c.title}</h3>
              {c.lines.map((l) => <p key={l} className="text-sm text-muted-foreground mt-1">{l}</p>)}
            </Card>
          ))}
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-8 max-w-6xl">
          <Card className="p-6 md:p-8 shadow-card border-border/60">
            <h2 className="text-2xl font-bold">Send us a message</h2>
            <p className="text-sm text-muted-foreground mt-1">Fill out the form and we'll respond within 24 hours.</p>
            <form className="mt-6 space-y-4" onSubmit={onSubmit}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" required placeholder="Your name" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" required placeholder="+92 ..." className="mt-1.5" />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required placeholder="you@example.com" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="subject">Program / Subject of Interest</Label>
                <Input id="subject" placeholder="e.g. A Level Physics" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" required rows={4} placeholder="Tell us how we can help..." className="mt-1.5" />
              </div>
              <Button type="submit" disabled={submitting} className="w-full bg-gradient-primary">
                <Send className="h-4 w-4 mr-1" /> {submitting ? "Sending..." : "Send Message"}
              </Button>
              <a
                href="https://wa.me/923139111182"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-md border border-success bg-success/10 text-success py-2.5 text-sm font-medium hover:bg-success/20 transition-colors"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </form>
          </Card>

          <div className="space-y-4">
            <Card className="overflow-hidden shadow-card border-border/60 h-full min-h-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d582.1913419397208!2d74.07865241775727!3d32.61234636992739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f05001e53e24f%3A0xad7fd69a6b361dd6!2sGigglesnGlow!5e0!3m2!1sen!2s!4v1778071372729!5m2!1sen!2s"
                className="w-full h-full"
                style={{ border: 0, minHeight: 400 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
