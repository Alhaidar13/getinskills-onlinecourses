import type { ReactNode } from "react";

import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

// Shared frame for every page other than the home page.
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="relative flex-1 overflow-hidden">
        <div className="orb -top-32 -left-24 size-[28rem] bg-primary/25" />
        <div className="orb top-40 right-0 size-[22rem] bg-pink/15" />
        <div className="relative">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
