"use client";

import { useState } from "react";
import { SquarePen, X, UserPlus } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { Tag } from "@/components/ui/Tag";
import { Input, Label, Select } from "@/components/ui/Input";
import { managedUsers, type ManagedUser } from "@/lib/data";

export function ManageUsersView() {
  const [users, setUsers] = useState<ManagedUser[]>(managedUsers);
  const [showDisabled, setShowDisabled] = useState(true);
  const [adding, setAdding] = useState(false);

  const visible = showDisabled ? users : users.filter((u) => !u.disabled);

  const toggleDisable = (id: number) =>
    setUsers((l) =>
      l.map((u) => (u.id === id ? { ...u, disabled: !u.disabled } : u))
    );

  const columns: Column<ManagedUser>[] = [
    {
      key: "name",
      header: "Name",
      render: (u) => (
        <span className={u.disabled ? "text-gray-3" : "font-medium text-secondary"}>
          {u.name}
        </span>
      ),
    },
    { key: "email", header: "Email", render: (u) => u.email },
    { key: "lastLogin", header: "Last Login", render: (u) => u.lastLogin },
    {
      key: "permission",
      header: "User Permissions",
      render: (u) => (
        <Tag tone={u.permission === "Administrator" ? "navy" : "gray"}>
          {u.permission}
        </Tag>
      ),
    },
    {
      key: "action",
      header: "Action",
      align: "right",
      render: (u) => (
        <div className="flex items-center justify-end gap-4">
          <button className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark">
            <SquarePen size={15} /> Edit Details
          </button>
          <button
            onClick={() => toggleDisable(u.id)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-danger hover:brightness-90"
          >
            <X size={15} /> {u.disabled ? "Enable" : "Disable"}
          </button>
        </div>
      ),
    },
  ];

  const addUser = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setUsers((l) => [
      ...l,
      {
        id: Date.now(),
        name: String(form.get("name") || "New User"),
        email: String(form.get("email") || ""),
        lastLogin: "—",
        permission: (String(form.get("permission")) as ManagedUser["permission"]) || "User",
      },
    ]);
    setAdding(false);
  };

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-lg font-semibold text-secondary">Manage User</h1>
        <div className="flex items-center gap-5">
          <button
            onClick={() => setShowDisabled((v) => !v)}
            className="text-sm font-medium text-secondary underline underline-offset-2 hover:text-primary"
          >
            {showDisabled ? "Hide Disable Users" : "Show Disable Users"}
          </button>
          <Button size="md" onClick={() => setAdding(true)}>
            <UserPlus size={16} /> Add User
          </Button>
        </div>
      </div>

      <div className="mt-4">
        <DataTable columns={columns} rows={visible} getKey={(u) => u.id} minWidth={820} />
      </div>

      {adding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-secondary/40 backdrop-blur-sm"
            onClick={() => setAdding(false)}
          />
          <form
            onSubmit={addUser}
            className="relative w-full max-w-md animate-fade-in rounded-2xl bg-white p-6 shadow-pop"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-secondary">Add User</h2>
              <button
                type="button"
                onClick={() => setAdding(false)}
                className="text-gray-4 hover:text-secondary"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <Label>Full Name</Label>
                <Input name="name" placeholder="Jane Doe" required />
              </div>
              <div>
                <Label>Email</Label>
                <Input name="email" type="email" placeholder="jane@bidout.app" required />
              </div>
              <div>
                <Label>User Permissions</Label>
                <Select name="permission" defaultValue="User">
                  <option>User</option>
                  <option>Administrator</option>
                </Select>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => setAdding(false)}>
                Cancel
              </Button>
              <Button type="submit">Add User</Button>
            </div>
          </form>
        </div>
      )}
    </Card>
  );
}
