"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Settings,
  Building2,
  Eye,
  BarChart3,
  Check,
  X,
  FileText,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { Tag } from "@/components/ui/Tag";
import { Avatar } from "@/components/ui/Avatar";
import {
  suppliers,
  teamMembers,
  lineItems,
  attachments,
} from "@/lib/data";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2 py-1 text-sm">
      <span className="w-32 shrink-0 font-semibold text-secondary">{label}</span>
      <span className="text-gray-4">{value}</span>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 mt-8 text-base font-semibold text-secondary">
      {children}
    </h3>
  );
}

function DetailTab() {
  return (
    <div>
      <SectionTitle>Bid Details</SectionTitle>
      <div className="max-w-2xl">
        <InfoRow label="Bid Title" value="Annual Chemical Bid" />
        <InfoRow label="Bid Type" value="RFP" />
        <InfoRow label="Due Date/Time" value="08/26/2022 @ 12:00pm CST" />
        <InfoRow label="Region" value="Permian Basin" />
        <InfoRow label="Q&A" value="No" />
      </div>

      <SectionTitle>Bid Description</SectionTitle>
      <p className="max-w-3xl text-sm leading-relaxed text-gray-4">
        Praesent ac pulvinar diam, at aliquet quam. Vivamus eu metus blandit,
        maximus massa id, semper nisi. Quisque vel libero amet, rhoncus diam in,
        vulputate lectus. Curabitur tristique blandit turpis sed vestibulum.
        Suspendisse porttitor lectus ac ipsum convallis, non tristique nibh
        venenatis.
      </p>

      <SectionTitle>Safety Headline</SectionTitle>
      <p className="max-w-3xl text-sm leading-relaxed text-gray-4">
        Curabitur elementum pellentesque massa. Duis at feugiat erat. Donec porta
        feugiat quam at ullamcorper. Quisque et sollicitudin dui.
      </p>

      {/* Invited suppliers */}
      <SectionTitle>Invited Suppliers</SectionTitle>
      <div className="divide-y divide-line rounded-2xl border border-line">
        {suppliers.map((s) => (
          <div key={s.id} className="flex items-center gap-4 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-2 text-gray-4">
              <Building2 size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-secondary">
                {s.name}
              </p>
              <button className="text-xs text-primary underline underline-offset-2">
                View Profile
              </button>
            </div>
            <div className="flex items-center gap-4 text-gray-4">
              <BarChart3 size={16} />
              <Eye size={16} />
              {s.invited ? (
                <Check size={16} className="text-primary" />
              ) : (
                <X size={16} className="text-danger" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Team members */}
      <SectionTitle>Team Members</SectionTitle>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[...teamMembers, ...teamMembers].slice(0, 6).map((m, i) => (
          <div key={i} className="flex items-center gap-3">
            <Avatar name={m.name} size={36} />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-secondary">
                {m.name}
              </p>
              <p className="truncate text-xs text-gray-4">Bid owner</p>
            </div>
          </div>
        ))}
      </div>

      {/* Line items */}
      <SectionTitle>Line Items</SectionTitle>
      <div className="scrollbar-thin overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-gray-4">
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Unit/Measure</th>
              <th className="px-4 py-3">Input Type</th>
              <th className="px-4 py-3">QTY</th>
              <th className="px-4 py-3">Buyer Comment</th>
            </tr>
          </thead>
          <tbody>
            {lineItems.map((r, i) => (
              <tr key={r.id} className={i % 2 ? "bg-gray-1" : "bg-white"}>
                <td className="px-4 py-3 text-sm text-secondary">{r.description}</td>
                <td className="px-4 py-3 text-sm text-secondary">{r.unit}</td>
                <td className="px-4 py-3 text-sm text-secondary">{r.inputType}</td>
                <td className="px-4 py-3 text-sm text-secondary">{r.qty}</td>
                <td className="px-4 py-3 text-sm text-gray-4">{r.comment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Attachments */}
      <SectionTitle>Attachments</SectionTitle>
      <div className="divide-y divide-line rounded-2xl border border-line">
        {attachments.map((a) => (
          <div key={a.id} className="flex items-center gap-3 p-4">
            <FileText size={18} className="text-primary" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-secondary">
                {a.name}
              </p>
              <p className="text-xs text-gray-4">{a.comment}</p>
            </div>
            <span className="hidden text-xs text-gray-4 sm:block">
              {a.uploadedBy} • {a.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Placeholder({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-20 text-center">
      <p className="text-base font-medium text-secondary">{label}</p>
      <p className="max-w-sm text-sm text-gray-4">
        This section becomes available as suppliers respond to your bid.
      </p>
    </div>
  );
}

export function BidDetailView({ bidId }: { bidId: string }) {
  const [tab, setTab] = useState("detail");

  const tabs = [
    { key: "detail", label: "Bid Detail" },
    {
      key: "submissions",
      label: "Bid Submissions",
      badge: <span className="rounded bg-primary px-1.5 text-xs font-semibold text-white">3</span>,
    },
    {
      key: "chat",
      label: "Bid Chat",
      badge: <span className="rounded bg-primary px-1.5 text-xs font-semibold text-white">2</span>,
    },
    { key: "broadcast", label: "Bid Broadcast" },
    { key: "qa", label: "Q&A" },
    { key: "audit", label: "Audit Trail" },
  ];

  return (
    <Card className="relative overflow-hidden">
      <span className="absolute left-0 top-0 h-full w-1 bg-primary" />

      {/* Header */}
      <div className="flex flex-col gap-4 px-5 pt-5 sm:px-8 sm:pt-7 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-secondary">
            Annual Chemical Bid
          </h1>
          <div className="mt-2 space-y-0.5 text-xs text-gray-4">
            <p>Bid: #{bidId}</p>
            <p>Due Date/Time: 08/26/2022 @ 12:00pm CST</p>
            <p>Created by: Tyler Cherry</p>
            <p>Bid Type: RFP</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary-soft px-4 py-2 text-center">
            <p className="text-sm font-semibold text-primary">
              Status: Receiving Bids
            </p>
            <p className="text-xs text-primary/80">3 Bids Received</p>
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-gray-4 hover:text-secondary">
            <Settings size={18} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-5 px-3 sm:px-6">
        <Tabs items={tabs} value={tab} onChange={setTab} />
      </div>

      {/* Content */}
      <div className="animate-fade-in px-5 pb-8 pt-2 sm:px-8">
        {tab === "detail" && <DetailTab />}
        {tab === "submissions" && <Placeholder label="Bid Submissions" />}
        {tab === "chat" && (
          <div className="py-6">
            <Link
              href="/messages"
              className="text-sm font-medium text-primary underline underline-offset-2"
            >
              Open the conversation in Messages →
            </Link>
          </div>
        )}
        {tab === "broadcast" && <Placeholder label="Bid Broadcast" />}
        {tab === "qa" && <Placeholder label="Questions & Answers" />}
        {tab === "audit" && <Placeholder label="Audit Trail" />}
      </div>
    </Card>
  );
}
