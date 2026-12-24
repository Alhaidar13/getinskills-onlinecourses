import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

export function SectionHeading({
  id,
  eyebrow,
  title,
  text,
  align = "center",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  text?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <span className="glass inline-block rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-violet uppercase">
        {eyebrow}
      </span>
      <h2 id={id} className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-muted-foreground">{text}</p> : null}
    </Reveal>
  );
}

