"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, UserCog } from "lucide-react";
import { cn } from "@/lib/utils";
import { mainNav, adminNav } from "./nav-items";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const [adminOpen, setAdminOpen] = useState(true);

  return (
    <nav className="flex h-full flex-col gap-1 overflow-y-auto px-4 py-6 scrollbar-thin">
      {mainNav.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-primary-soft text-primary"
                : "text-gray-4 hover:bg-gray-1 hover:text-secondary"
            )}
          >
            {active && (
              <span className="absolute -left-4 top-1/2 h-6 -translate-y-1/2 rounded-r-full border-l-[3px] border-primary" />
            )}
            <Icon size={20} className="shrink-0" />
            <span className="flex-1 truncate">{item.label}</span>
            {item.badge ? (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-primary px-1.5 text-xs font-semibold text-white">
                {item.badge}
              </span>
            ) : null}
          </Link>
        );
      })}

      <div className="my-3 border-t border-line" />

      {/* Admin group */}
      <button
        onClick={() => setAdminOpen((o) => !o)}
        className={cn(
          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
          isActive(pathname, adminNav.parentHref)
            ? "text-primary"
            : "text-gray-4 hover:text-secondary"
        )}
      >
        <UserCog size={20} className="shrink-0" />
        <span className="flex-1 text-left">{adminNav.parentLabel}</span>
        <ChevronDown
          size={16}
          className={cn("transition-transform", adminOpen && "rotate-180")}
        />
      </button>

      {adminOpen && (
        <div className="ml-9 flex flex-col gap-1 border-l border-line pl-3">
          <Link
            href={adminNav.parentHref}
            onClick={onNavigate}
            className={cn(
              "rounded-lg px-2 py-1.5 text-sm transition-colors",
              isActive(pathname, adminNav.parentHref)
                ? "font-medium text-primary"
                : "text-gray-4 hover:text-secondary"
            )}
          >
            Corporate Profile
          </Link>
          {adminNav.children.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              onClick={onNavigate}
              className={cn(
                "rounded-lg px-2 py-1.5 text-sm transition-colors",
                isActive(pathname, c.href)
                  ? "font-medium text-primary"
                  : "text-gray-4 hover:text-secondary"
              )}
            >
              {c.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
