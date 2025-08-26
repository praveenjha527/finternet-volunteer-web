"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import FinternetLogo from "./finternetLogo";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="z-20 relative px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="flex justify-between items-center mx-auto max-w-7xl">
        <FinternetLogo />
        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </Button>

        {/* Desktop navigation - hidden for now but ready for future pages */}
        <nav className="hidden md:flex items-center space-x-8">
          {/* Navigation items will go here when more pages are added */}
        </nav>
      </div>

      {/* Mobile menu overlay */}
      {isMenuOpen && (
        <div className="md:hidden top-full right-0 left-0 absolute bg-background/95 backdrop-blur-sm border-t">
          <nav className="space-y-4 px-4 py-6">
            {/* Mobile navigation items will go here when more pages are added */}
            <div className="text-muted-foreground text-center">
              Navigation menu ready for additional pages
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
