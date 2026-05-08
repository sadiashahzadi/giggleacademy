import type { ReactNode } from "react";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} mb-12`}>
      {eyebrow && (
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-balance">{title}</h2>
      {description && <p className="mt-4 text-muted-foreground text-balance">{description}</p>}
    </div>
  );
}

export function PageHero({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 py-20 md:py-28 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight animate-fade-up">{title}</h1>
        {description && (
          <p className="mt-4 max-w-2xl mx-auto text-white/85 text-lg animate-fade-up" style={{ animationDelay: "0.1s" }}>
            {description}
          </p>
        )}
        {children && <div className="mt-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>{children}</div>}
      </div>
    </section>
  );
}
