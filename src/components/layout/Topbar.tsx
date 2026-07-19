"use client";

import Link from "next/link";
import { Menu, Plus, ChevronDown, Bell } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Avatar } from "@/components/ui/Avatar";
import { currentUser } from "@/lib/data";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-white px-4 sm:h-[72px] sm:px-6">
      {/* Hamburger — toggles mobile drawer */}
      <button
        onClick={onMenu}
        className="flex h-10 w-10 items-center justify-center rounded-lg text-secondary hover:bg-gray-2 lg:hidden"
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      <Link href="/" className="shrink-0">
        <Logo size="md" />
      </Link>

      {/* Create bid CTA */}
      <Link
        href="/bids/create"
        className="ml-2 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-soft transition-transform hover:scale-105 hover:bg-primary-dark sm:ml-6"
        aria-label="Create a bid"
        title="Create a bid"
      >
        <Plus size={22} strokeWidth={2.5} />
      </Link>

      <div className="flex-1" />

      <button
        className="relative hidden h-10 w-10 items-center justify-center rounded-lg text-gray-4 hover:bg-gray-2 sm:flex"
        aria-label="Notifications"
      >
        <Bell size={20} />
        <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-primary" />
      </button>

      <Link
        href="/profile"
        className="flex items-center gap-2 rounded-full py-1 pl-2 pr-1 transition-colors hover:bg-gray-1 sm:gap-3 sm:pl-3"
      >
        <span className="hidden text-sm font-medium text-secondary sm:block">
          {currentUser.firstName}{" "}
          <span className="font-semibold">{currentUser.lastName}</span>
        </span>
        <Avatar name={currentUser.name} src={currentUser.avatar} size={40} />
        <ChevronDown size={16} className="hidden text-gray-4 sm:block" />
      </Link>
    </header>
  );
}
