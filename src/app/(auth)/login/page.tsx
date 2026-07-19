"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthSplit } from "@/components/auth/AuthSplit";
import { Button } from "@/components/ui/Button";
import { Input, PasswordInput, Label } from "@/components/ui/Input";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Prototype: no real auth — go straight to the dashboard.
    router.push("/");
  };

  return (
    <AuthSplit>
      <form onSubmit={onSubmit} className="animate-fade-in">
        <div className="mb-5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-2">
          <Label htmlFor="password">Password</Label>
          <PasswordInput
            id="password"
            placeholder="Type your password..."
            required
          />
        </div>

        <Link
          href="/forgot-password"
          className="text-sm font-semibold text-secondary underline underline-offset-2 hover:text-primary"
        >
          Forgot password?
        </Link>

        <Button type="submit" fullWidth size="lg" className="mt-8">
          Submit
        </Button>
      </form>

      <p className="mt-auto pb-8 pt-16 text-center text-sm text-secondary">
        Don&apos;t have an account yet?{" "}
        <Link href="/login" className="font-semibold text-primary underline underline-offset-2">
          Join BidOut
        </Link>
      </p>
    </AuthSplit>
  );
}
