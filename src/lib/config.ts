type Environment = "production" | "preview" | "development";

function readEnvironment(): Environment {
  const value = process.env.VERCEL_ENV;
  return value === "production" || value === "preview" ? value : "development";
}

export const config = {
  environment: readEnvironment(),
  commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local",
} as const;
