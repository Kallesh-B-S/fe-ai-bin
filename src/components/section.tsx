import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("py-16 md:py-24", className)}>
      <div className="container">
        <h2 className="text-3xl font-bold font-headline text-center md:text-4xl lg:text-5xl mb-12">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
