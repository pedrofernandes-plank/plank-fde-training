import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-6 px-4 py-16">
      <p className="text-sm font-semibold tracking-tight text-muted-foreground">
        WorkBot
      </p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        404: Page not found
      </h1>
      <p className="max-w-2xl text-lg text-muted-foreground">
        The page you are looking for does not exist or has moved.
      </p>
      <div>
        <Link href="/" className={cn(buttonVariants({ size: "lg" }))}>
          Back home
        </Link>
      </div>
    </main>
  );
}
