import {
  Building2,
  Camera,
  FileText,
  Video,
  Plus,
  UploadCloud,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea, Select } from "@/components/ui/Input";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { teamMembers } from "@/lib/data";

function Section({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <section className="border-t border-line px-5 py-6 sm:px-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-secondary">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

const regions = ["Permian Basin", "Eagle Ford", "Bakken", "Gulf Coast", "Rockies", "Mid-Continent"];

export default function EditCorporateProfilePage() {
  return (
    <div className="mx-auto max-w-[1000px]">
      <Card className="overflow-hidden">
        {/* Header */}
        <div className="flex flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-4">
            <div className="relative">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <Building2 size={26} />
              </span>
              <button className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white shadow-soft">
                <Camera size={13} />
              </button>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-secondary">Patterson-UTI</h1>
              <p className="text-sm text-gray-4">Oilfield Services Supplier</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">Cancel</Button>
            <Button>Save Changes</Button>
          </div>
        </div>

        {/* Description */}
        <Section title="Company Description">
          <Textarea
            className="min-h-[120px]"
            defaultValue="Patterson-UTI is a leading provider of oilfield services and products to oil and natural gas exploration and production companies in the United States."
          />
        </Section>

        {/* Services */}
        <Section title="Service Categories">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <Label>Primary Category</Label>
              <Select defaultValue="Drilling">
                <option>Drilling</option>
                <option>Chemicals</option>
                <option>Water Management</option>
                <option>Logistics</option>
              </Select>
            </div>
            <div>
              <Label>Sub Category</Label>
              <Select defaultValue="Directional Drilling">
                <option>Directional Drilling</option>
                <option>Pressure Pumping</option>
                <option>Completions</option>
              </Select>
            </div>
          </div>
        </Section>

        {/* Regions */}
        <Section title="Regions Served">
          <div className="flex flex-wrap gap-2">
            {regions.map((r, i) => (
              <label
                key={r}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm text-secondary hover:border-primary"
              >
                <input
                  type="checkbox"
                  defaultChecked={i < 3}
                  className="h-4 w-4 accent-[#0D9648]"
                />
                {r}
              </label>
            ))}
          </div>
        </Section>

        {/* Documents */}
        <Section
          title="Corporate Documents"
          action={
            <Button variant="soft" size="sm">
              <UploadCloud size={15} /> Upload
            </Button>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {["Company Profile.pdf", "Safety Record.pdf", "Insurance Certificate.pdf", "W-9 Form.pdf"].map(
              (doc) => (
                <div
                  key={doc}
                  className="flex items-center gap-3 rounded-xl border border-line p-3"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <FileText size={16} />
                  </span>
                  <span className="truncate text-sm text-secondary">{doc}</span>
                </div>
              )
            )}
          </div>
        </Section>

        {/* Videos */}
        <Section
          title="Company Videos"
          action={
            <Button variant="soft" size="sm">
              <Plus size={15} /> Add Video
            </Button>
          }
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[1, 2].map((v) => (
              <div
                key={v}
                className="flex aspect-video items-center justify-center rounded-xl bg-gray-2 text-gray-4"
              >
                <Video size={28} />
              </div>
            ))}
          </div>
        </Section>

        {/* Sales reps */}
        <Section
          title="Sales Representatives"
          action={
            <Button variant="soft" size="sm">
              <Plus size={15} /> Add Rep
            </Button>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((m) => (
              <div
                key={m.id}
                className="flex items-center gap-3 rounded-2xl border border-line p-3"
              >
                <Avatar name={m.name} size={40} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-secondary">
                    {m.name}
                  </p>
                  <p className="truncate text-xs text-gray-4">{m.email}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section title="Contact & Payment">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <Label>Phone</Label>
              <Input defaultValue="(281) 765-7100" />
            </div>
            <div>
              <Label>Website</Label>
              <Input defaultValue="www.patenergy.com" />
            </div>
            <div className="sm:col-span-2">
              <Label>Address</Label>
              <Input defaultValue="10713 W Sam Houston Pkwy N, Houston, TX 77064" />
            </div>
            <div>
              <Label>Payment Terms</Label>
              <Select defaultValue="Net 30">
                <option>Net 30</option>
                <option>Net 45</option>
                <option>Net 60</option>
              </Select>
            </div>
            <div>
              <Label>Tax ID</Label>
              <Input placeholder="XX-XXXXXXX" />
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <Button className="px-10">Save Changes</Button>
          </div>
        </Section>
      </Card>
    </div>
  );
}
