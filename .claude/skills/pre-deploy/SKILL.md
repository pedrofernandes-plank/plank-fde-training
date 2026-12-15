---
name: pre-deploy
description: Check the project is ready to deploy (typecheck, tests, console.log, env vars) and report pass or fail.
disable-model-invocation: true
allowed-tools: Bash(pnpm typecheck *) Bash(pnpm test *) Bash(grep *) Bash(node *) Bash(echo *)
---

## Typecheck

!`pnpm typecheck 2>&1; echo "exit $?"`

## Tests

!`pnpm test 2>&1; echo "exit $?"`

## console.log in src/

!`grep -rn "console\.log" src/ || echo "none"`

## Env vars missing (from .env.example)

!`node -e 'try{process.loadEnvFile(".env.local")}catch{}const fs=require("fs");if(!fs.existsSync(".env.example")){console.log("no .env.example");process.exit()}const names=fs.readFileSync(".env.example","utf8").split("\n").map(l=>l.trim()).filter(l=>l&&!l.startsWith("#")).map(l=>l.split("=")[0].trim());const missing=names.filter(n=>!process.env[n]);console.log(missing.length?"missing: "+missing.join(", "):"none missing ("+names.length+" checked)")'`

## Instructions

Reply with only a table of the 4 checks above (Check | Result | Details), each PASS or FAIL, and a one-line verdict: **Ready to deploy** or **Not ready**. A check fails on a non-zero exit, any `console.log` match, or any missing variable. Nothing else.
