import { MessageCircle } from "lucide-react";
import { useLocation } from "@tanstack/react-router";

const PHONE = "923139111182"; // international format, no + or spaces

const QUICK_REPLIES = [
  "1️⃣ Fee structure",
  "2️⃣ Class timings",
  "3️⃣ Admission form & process",
  "4️⃣ Available subjects",
  "5️⃣ Talk to a counselor",
];

const intros: Record<string, string> = {
  "/": "Hi G-Academy 👋, I'd like to know more about your academy.",
  "/about": "Hi G-Academy 👋, I'd like to learn more about your academy and faculty.",
  "/programs": "Hi G-Academy 👋, I'm interested in your programs (High School / O Level / A Level / Inter / University).",
  "/subjects": "Hi G-Academy 👋, I'd like details about the subjects you teach.",
  "/admissions": "Hi G-Academy 👋, I'd like to apply for admission.",
  "/results": "Hi G-Academy 👋, I saw your results page and I'd like to enroll.",
  "/contact": "Hi G-Academy 👋, I'd like to get in touch regarding admissions.",
};

function buildMessage(pathname: string) {
  const intro = intros[pathname] ?? intros["/"];
  return `${intro}\n\nPlease share details on (reply with a number):\n${QUICK_REPLIES.join("\n")}`;
}

export function WhatsAppButton() {
  const { pathname } = useLocation();
  const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(buildMessage(pathname))}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with G-Academy on WhatsApp"
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-2 rounded-full bg-[#25D366] text-white pl-4 pr-5 py-3 shadow-elegant hover:bg-[#1ebe57] transition-all hover:scale-105 animate-fade-in"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white/40 opacity-75 animate-ping" />
        <MessageCircle className="relative h-5 w-5" fill="currentColor" />
      </span>
      <span className="hidden sm:inline text-sm font-semibold">Chat on WhatsApp</span>
    </a>
  );
}
