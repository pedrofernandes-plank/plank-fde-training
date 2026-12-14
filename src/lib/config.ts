type Environment = "production" | "preview" | "development";

const GIT_SHA = /^[0-9a-f]{7,40}$/i;

function readEnvironment(): Environment {
  const value = process.env.VERCEL_ENV;
  return value === "production" || value === "preview" ? value : "development";
}

function readCommit(): string {
  const sha = process.env.VERCEL_GIT_COMMIT_SHA?.trim() ?? "";
  return GIT_SHA.test(sha) ? sha.slice(0, 7).toLowerCase() : "local";
}

export const config = {
  environment: readEnvironment(),
  commit: readCommit(),
} as const;
