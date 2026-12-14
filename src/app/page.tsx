import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  description:
    "Enterprise workflows, handled. WorkBot routes requests, approvals and hand-offs between teams to the right person.",
};

export default function Home() {
  return (
    <>
      <header className="border-b">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
          <Link href="/" className="font-semibold tracking-tight">
            WorkBot
          </Link>
          <nav>
            <Link
              href="/settings"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Settings
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 px-4 py-16">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Enterprise workflows, handled.
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          WorkBot runs the everyday workflows of a company: requests, approvals
          and hand-offs between teams. It routes each step to the right person,
          keeps track of where things stand, and lets people spend their time on
          the work instead of chasing it.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/settings" className={cn(buttonVariants({ size: "lg" }))}>
            Settings
          </Link>
          <a
            href="/api/health"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Health check
          </a>
        </div>
      </main>
    </>
  );
}
