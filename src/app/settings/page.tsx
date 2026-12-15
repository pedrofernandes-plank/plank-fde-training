import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense, type ComponentProps } from "react";
import { Notice } from "@/components/notice";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Settings",
  description: "The environment and commit this copy of WorkBot is running.",
  robots: { index: false },
};

const environmentBadge: Record<
  typeof config.environment,
  ComponentProps<typeof Badge>["variant"]
> = {
  production: "default",
  preview: "secondary",
  development: "outline",
};

async function PreviewNotice() {
  await connection();
  if (config.environment !== "preview") return null;
  return (
    <div className="mb-6">
      <Notice title="You're viewing a preview deployment">
        Changes here come from an open pull request, not production.
      </Notice>
    </div>
  );
}

async function DeploymentDetails() {
  await connection();
  return (
    <dl className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-3 text-sm">
      <dt className="text-muted-foreground">Environment</dt>
      <dd>
        <Badge variant={environmentBadge[config.environment]}>
          {config.environment}
        </Badge>
      </dd>
      <dt className="text-muted-foreground">Commit</dt>
      <dd className="font-mono">{config.commit}</dd>
    </dl>
  );
}

export default function SettingsPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-10 sm:py-16">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">Settings</h1>
      <Suspense>
        <PreviewNotice />
      </Suspense>
      <Card>
        <CardHeader>
          <CardTitle>Deployment</CardTitle>
          <CardDescription>
            Where this copy of WorkBot is running.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense
            fallback={<p className="text-sm text-muted-foreground">Loading…</p>}
          >
            <DeploymentDetails />
          </Suspense>
        </CardContent>
      </Card>
    </main>
  );
}
