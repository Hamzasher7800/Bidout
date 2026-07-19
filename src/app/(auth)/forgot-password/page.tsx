"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, CheckCircle2 } from "lucide-react";
import { AuthSplit } from "@/components/auth/AuthSplit";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <AuthSplit>
      {sent ? (
        <div className="animate-fade-in rounded-2xl bg-primary-softer p-6 text-center">
          <CheckCircle2 className="mx-auto mb-3 text-primary" size={40} />
          <h1 className="text-lg font-semibold text-secondary">Check your inbox</h1>
          <p className="mt-2 text-sm text-gray-4">
            If an account exists for that email, we&apos;ve sent a reset link.
          </p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="animate-fade-in"
        >
          <div className="mb-5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="example@bidout.app"
              required
            />
          </div>
          <Button type="submit" fullWidth size="lg">
            Request Reset Password Link
          </Button>
        </form>
      )}

      <div className="mt-auto flex items-center justify-center gap-1 pb-8 pt-16">
        <Link
          href="/login"
          className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:text-primary"
        >
          <ChevronLeft size={18} /> Back to Log In
        </Link>
      </div>
    </AuthSplit>
  );
}
