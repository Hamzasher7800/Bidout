"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  MoreHorizontal,
  Send,
  Paperclip,
  Users,
  ImageIcon,
  ArrowLeft,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";
import { conversations, chatMessages, currentUser } from "@/lib/data";

export function ChatView() {
  const [activeId, setActiveId] = useState(conversations[0].id);
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);
  const active = conversations.find((c) => c.id === activeId)!;

  return (
    <Card className="flex h-[calc(100vh-140px)] min-h-[520px] overflow-hidden">
      {/* Conversation list */}
      <div
        className={cn(
          "flex w-full shrink-0 flex-col border-r border-line md:w-[340px]",
          showChatOnMobile ? "hidden md:flex" : "flex"
        )}
      >
        <div className="flex items-center gap-2 p-4">
          <div className="relative flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-3"
            />
            <input
              placeholder="Search"
              className="h-10 w-full rounded-xl border border-line bg-white pl-10 pr-3 text-sm placeholder:text-gray-3 focus:border-primary focus:outline-none"
            />
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary hover:bg-primary/15">
            <Plus size={18} />
          </button>
        </div>

        <div className="scrollbar-thin flex-1 overflow-y-auto">
          {conversations.map((c) => {
            const isActive = c.id === activeId;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setActiveId(c.id);
                  setShowChatOnMobile(true);
                }}
                className={cn(
                  "flex w-full items-start gap-3 border-l-2 px-4 py-3 text-left transition-colors",
                  isActive
                    ? "border-primary bg-primary-softer"
                    : "border-transparent hover:bg-gray-1"
                )}
              >
                {c.group ? (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                    <Users size={18} />
                  </span>
                ) : (
                  <Avatar name={c.name} src={c.avatar} size={40} />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-secondary">
                    {c.name}
                  </p>
                  {c.subtitle && (
                    <p className="truncate text-xs text-gray-4">{c.subtitle}</p>
                  )}
                  {c.bid && <p className="truncate text-xs text-gray-4">{c.bid}</p>}
                </div>
                <span className="whitespace-nowrap text-xs text-gray-3">
                  {c.time}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active conversation */}
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col",
          showChatOnMobile ? "flex" : "hidden md:flex"
        )}
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-line p-4">
          <button
            onClick={() => setShowChatOnMobile(false)}
            className="text-secondary md:hidden"
            aria-label="Back"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-secondary">{active.name}</p>
            {active.subtitle && (
              <p className="truncate text-xs text-gray-4">
                {active.subtitle} {active.bid ? `• ${active.bid}` : ""}
              </p>
            )}
          </div>
          <div className="relative hidden sm:block">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-3"
            />
            <input
              placeholder="Search this conversation"
              className="h-9 w-56 rounded-xl border border-line pl-9 pr-3 text-sm placeholder:text-gray-3 focus:border-primary focus:outline-none"
            />
          </div>
          <button className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <MoreHorizontal size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="scrollbar-thin flex-1 space-y-4 overflow-y-auto p-5">
          {chatMessages.map((m) =>
            m.dateDivider ? (
              <div key={m.id} className="flex items-center justify-center">
                <span className="rounded-full bg-gray-2 px-3 py-1 text-xs text-gray-4">
                  {m.dateDivider}
                </span>
              </div>
            ) : (
              <div
                key={m.id}
                className={cn(
                  "rounded-2xl p-3",
                  m.self ? "bg-gray-1" : "bg-white"
                )}
              >
                <div className="mb-1 flex items-center justify-between gap-4">
                  <span className="text-sm font-semibold text-secondary">
                    {m.author}
                  </span>
                  <span className="text-xs text-gray-3">{m.time}</span>
                </div>
                {m.text && (
                  <p className="whitespace-pre-line text-sm text-gray-4">
                    {m.text}
                  </p>
                )}
                {m.image && (
                  <div className="mt-1 flex h-28 w-40 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <ImageIcon size={22} />
                  </div>
                )}
              </div>
            )
          )}
        </div>

        {/* Composer */}
        <div className="flex items-end gap-3 border-t border-line p-4">
          <textarea
            placeholder="Message here..."
            rows={2}
            className="min-h-[52px] flex-1 resize-none rounded-xl border border-line px-4 py-3 text-sm placeholder:text-gray-3 focus:border-primary focus:outline-none"
          />
          <div className="flex flex-col gap-2">
            <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-white hover:bg-primary-dark">
              <Send size={16} /> Send
            </button>
            <button className="flex h-10 items-center justify-center rounded-xl bg-primary-soft text-primary hover:bg-primary/15">
              <Paperclip size={18} />
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
}
