import { Logo } from "@/components/ui/Logo";

/**
 * Split-screen auth layout: form panel on the left, brand hero on the right.
 * Mobile = single full-width column (hero hidden). Desktop = two columns.
 */
export function AuthSplit({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full overflow-x-hidden lg:grid lg:grid-cols-2">
      {/* Form side */}
      <div className="flex min-h-screen w-full flex-col px-6 py-10 sm:px-10 lg:px-20 lg:py-16">
        <div className="mx-auto flex w-full max-w-[360px] flex-1 flex-col">
          <div className="pt-4 lg:pt-8">
            <Logo size="lg" />
          </div>
          <div className="mt-14 flex flex-1 flex-col">{children}</div>
        </div>
      </div>

      {/* Hero side */}
      <div className="relative hidden overflow-hidden lg:block">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/auth-hero.jpg)" }}
        />
        {/* Brand green tint to match the Figma treatment */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/70 via-primary/40 to-primary-dark/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-primary/10" />
      </div>
    </div>
  );
}
