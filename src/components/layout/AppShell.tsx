"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Topbar } from "./Topbar";
import { SidebarContent } from "./Sidebar";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f7f8fa]">
      <Topbar onMenu={() => setMobileOpen(true)} />

      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="sticky top-[72px] hidden h-[calc(100vh-72px)] w-[264px] shrink-0 border-r border-line bg-white lg:block">
          <SidebarContent />
        </aside>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-secondary/40 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <div className="absolute left-0 top-0 h-full w-[280px] max-w-[85vw] animate-slide-in bg-white shadow-pop">
              <div className="flex h-16 items-center justify-between border-b border-line px-4">
                <Link href="/" onClick={() => setMobileOpen(false)}>
                  <Logo size="md" />
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-secondary hover:bg-gray-2"
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>
              <div className="h-[calc(100%-64px)]">
                <SidebarContent onNavigate={() => setMobileOpen(false)} />
              </div>
            </div>
          </div>
        )}

        {/* Main content */}
        <main
          className={cn(
            "min-w-0 flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8"
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
