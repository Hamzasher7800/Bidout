"use client";

import { useState } from "react";
import { ExternalLink, Check, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { BidDetailForm } from "./BidDetailForm";
import { SupplierInvitation } from "./SupplierInvitation";
import { TeamMembers } from "./TeamMembers";
import { LineItemsEditor } from "./LineItemsEditor";
import { Attachments } from "./Attachments";
import { QuestionsEditor } from "./QuestionsEditor";

type StepKey =
  | "detail"
  | "suppliers"
  | "team"
  | "line-items"
  | "attachments"
  | "questions";

const steps: { key: StepKey; label: string; status: "done" | "warning" }[] = [
  { key: "detail", label: "Bid Detail", status: "done" },
  { key: "suppliers", label: "Supplier Invitation", status: "warning" },
  { key: "team", label: "Team Members", status: "warning" },
  { key: "line-items", label: "Line Items", status: "warning" },
  { key: "attachments", label: "Attachments", status: "done" },
  { key: "questions", label: "Questions", status: "warning" },
];

export function CreateBidWizard() {
  const [active, setActive] = useState<StepKey>("detail");

  return (
    <Card className="relative overflow-hidden">
      {/* Left accent bar */}
      <span className="absolute left-0 top-0 h-full w-1 bg-primary" />

      {/* Header */}
      <div className="flex flex-col gap-4 px-5 pt-5 sm:px-8 sm:pt-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-xl font-semibold text-secondary">
            Annual Chemical Bid
          </h1>
          <button className="inline-flex items-center gap-1.5 rounded-lg bg-primary-soft px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/15">
            <ExternalLink size={14} /> Preview Bid in Supplier View
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-xs text-gray-4">
            Autosaved Draft: 07/22/2022 12:51 pm
          </span>
          <Button size="md">Publish Bid</Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="scrollbar-thin mt-5 flex gap-1 overflow-x-auto border-b border-line px-3 sm:px-6">
        {steps.map((s) => {
          const isActive = s.key === active;
          return (
            <button
              key={s.key}
              onClick={() => setActive(s.key)}
              className={cn(
                "relative flex shrink-0 items-center gap-2 whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors",
                isActive ? "text-primary" : "text-gray-4 hover:text-secondary"
              )}
            >
              {s.label}
              {s.status === "done" ? (
                <Check size={15} className="text-primary" />
              ) : (
                <AlertCircle size={15} className="text-amber-500" />
              )}
              {isActive && (
                <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="animate-fade-in px-5 py-6 sm:px-8 sm:py-8">
        {active === "detail" && <BidDetailForm />}
        {active === "suppliers" && <SupplierInvitation />}
        {active === "team" && <TeamMembers />}
        {active === "line-items" && <LineItemsEditor />}
        {active === "attachments" && <Attachments />}
        {active === "questions" && <QuestionsEditor />}
      </div>
    </Card>
  );
}
