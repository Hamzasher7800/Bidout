import { Camera } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label, Select } from "@/components/ui/Input";
import { Avatar } from "@/components/ui/Avatar";
import { currentUser } from "@/lib/data";

export default function EditProfilePage() {
  return (
    <div className="mx-auto max-w-[900px]">
      <Card className="p-5 sm:p-6">
        <h1 className="text-lg font-semibold text-secondary">Edit Profile</h1>

        {/* Avatar */}
        <div className="mt-5 flex items-center gap-4">
          <div className="relative">
            <Avatar name={currentUser.name} src={currentUser.avatar} size={80} />
            <button className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow-soft">
              <Camera size={15} />
            </button>
          </div>
          <div>
            <p className="font-semibold text-secondary">{currentUser.name}</p>
            <p className="text-sm text-gray-4">{currentUser.role}</p>
          </div>
        </div>

        {/* Form */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <Label>First Name</Label>
            <Input defaultValue={currentUser.firstName} />
          </div>
          <div>
            <Label>Last Name</Label>
            <Input defaultValue={currentUser.lastName} />
          </div>
          <div>
            <Label>Email</Label>
            <Input type="email" defaultValue={currentUser.email} />
          </div>
          <div>
            <Label>Phone</Label>
            <Input type="tel" placeholder="(555) 123-4567" />
          </div>
          <div>
            <Label>Company</Label>
            <Input defaultValue={currentUser.company} />
          </div>
          <div>
            <Label>Role</Label>
            <Select defaultValue={currentUser.role}>
              <option>Administrator</option>
              <option>User</option>
            </Select>
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <Button variant="outline">Cancel</Button>
          <Button>Save Changes</Button>
        </div>
      </Card>
    </div>
  );
}
