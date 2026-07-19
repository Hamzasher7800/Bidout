"use client";

import { useState } from "react";
import { Plus, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";

type Q = { id: number; text: string; group: "Operational" | "Legal" };

const initial: Q[] = [
  { id: 1, text: "I agree that this pricing is valid and Supplier Name can perform the work?", group: "Operational" },
  { id: 2, text: "Do you currently have a HSE with buyer?", group: "Legal" },
  { id: 3, text: "Please explain your Previous safety incident.", group: "Legal" },
  { id: 4, text: "Upload your certificate of insurance", group: "Legal" },
];

function Group({ title, items }: { title: string; items: Q[] }) {
  return (
    <div className="mb-6">
      <h3 className="mb-3 text-sm font-semibold text-secondary">{title} Questions</h3>
      <div className="space-y-2">
        {items.map((q) => (
          <div
            key={q.id}
            className="flex items-center gap-3 rounded-xl border border-line bg-white p-3"
          >
            <GripVertical size={16} className="shrink-0 text-gray-3" />
            <p className="flex-1 text-sm text-secondary">{q.text}</p>
            <Tag tone="gray">Required Question</Tag>
          </div>
        ))}
      </div>
    </div>
  );
}

export function QuestionsEditor() {
  const [questions] = useState(initial);
  return (
    <div className="max-w-3xl">
      <Group
        title="Operational"
        items={questions.filter((q) => q.group === "Operational")}
      />
      <Group title="Legal" items={questions.filter((q) => q.group === "Legal")} />
      <Button variant="soft" size="sm">
        <Plus size={16} /> Add Question
      </Button>
    </div>
  );
}
