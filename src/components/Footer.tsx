import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube } from "lucide-react";
import logo from "@/assets/g-academy-logo.png";

export function Footer() {
  return (
    <footer className="bg-[oklch(0.18_0.04_260)] text-white/80 mt-20">
      <div className="container mx-auto px-4 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1.5 shadow-soft">
              <img src={logo} alt="G-Academy logo" className="h-full w-full object-contain" />
            </span>
            <span className="text-xl font-bold text-white">G-Academy</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Excellence in offline education for High School, O Level, A Level, and University students.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/programs" className="hover:text-white transition-colors">Programs</Link></li>
            <li><Link to="/subjects" className="hover:text-white transition-colors">Subjects</Link></li>
            <li><Link to="/admissions" className="hover:text-white transition-colors">Admissions</Link></li>
            {/* <li><Link to="/results" className="hover:text-white transition-colors">Results</Link></li> */}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0 text-secondary" /> Near Mukabbir University, Bhimber Road, Gujrat</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 shrink-0 text-secondary" /> (+92) 313-9111182</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 shrink-0 text-secondary" /> <span suppressHydrationWarning>gacademy@gmail.com</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Follow Us</h4>
          <div className="flex gap-3">
            {[Facebook, Instagram, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="h-10 w-10 grid place-items-center rounded-full bg-white/10 hover:bg-primary transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <p className="mt-6 text-xs">Mon – Sat · 9:00 AM – 6:00 PM</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-5 text-xs text-center text-white/60">
          © {new Date().getFullYear()} G-Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
