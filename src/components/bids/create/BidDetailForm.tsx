"use client";

import { useState } from "react";
import { Plus, Info, Calendar } from "lucide-react";
import { Label, Input, Textarea, Select } from "@/components/ui/Input";
import { RadioGroup } from "@/components/ui/Radio";
import { Button } from "@/components/ui/Button";

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 flex items-center gap-1.5">
      <span className="text-sm font-semibold text-secondary">{children}</span>
      <Info size={14} className="text-gray-3" />
    </div>
  );
}

export function BidDetailForm() {
  const [qa, setQa] = useState("Yes");
  const [extra, setExtra] = useState(false);

  return (
    <div className="max-w-3xl">
      <div className="mb-5">
        <Label>Bid Title</Label>
        <Input defaultValue="Annual Chemical Bid" />
      </div>

      <div className="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <FieldLabel>Bid Type</FieldLabel>
          <Select defaultValue="RFP">
            <option>RFP</option>
            <option>RFQ</option>
            <option>RFI</option>
            <option>Auction</option>
          </Select>
        </div>
        <div>
          <Label>Due/Date Time</Label>
          <div className="relative">
            <Input defaultValue="12 May 2016" className="pr-11" />
            <Calendar
              size={18}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-4"
            />
          </div>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label>Region</Label>
          <Select defaultValue="">
            <option value="" disabled>
              Select
            </option>
            <option>Permian Basin</option>
            <option>Eagle Ford</option>
            <option>Bakken</option>
            <option>Gulf Coast</option>
          </Select>
        </div>
        <div>
          <FieldLabel>Q&amp;A</FieldLabel>
          <div className="flex h-12 items-center">
            <RadioGroup options={["Yes", "No"]} value={qa} onChange={setQa} />
          </div>
        </div>
      </div>

      <div className="mb-4">
        <Label>Bid Description</Label>
        <Textarea placeholder="Describe here..." className="min-h-[130px]" />
      </div>

      {extra && (
        <div className="mb-4 animate-fade-in">
          <Label>Additional Description</Label>
          <Textarea placeholder="Add more details..." />
        </div>
      )}

      <Button
        type="button"
        variant="soft"
        size="sm"
        onClick={() => setExtra((v) => !v)}
      >
        <Plus size={16} /> Add Additional Description
      </Button>

      <div className="mt-8 flex justify-center">
        <Button size="lg" className="px-12">
          Save Changes
        </Button>
      </div>
    </div>
  );
}
