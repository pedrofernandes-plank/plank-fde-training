/**
 * The only module that reads process.env. Import values from "@/lib/config".
 * Fallbacks cover local development, where Vercel's variables are not set.
 */

type Environment = "production" | "preview" | "development";

function readEnvironment(): Environment {
  const value = process.env.VERCEL_ENV;
  return value === "production" || value === "preview" ? value : "development";
}

export const config = {
  environment: readEnvironment(),
  commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local",
} as const;
