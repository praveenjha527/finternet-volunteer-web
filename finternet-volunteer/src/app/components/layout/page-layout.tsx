import type { ReactNode } from "react";
import { Header } from "./header";
import { BackgroundPattern } from "./background-pattern";

interface PageLayoutProps {
  children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="relative bg-gradient-to-br from-slate-50 to-blue-50/30 min-h-screen overflow-hidden">
      <BackgroundPattern />
      <div className="z-10 relative flex flex-col min-h-screen">
        <Header />
        <div className="flex flex-1 justify-center items-center">
          {children}
        </div>
      </div>
    </div>
  );
}
