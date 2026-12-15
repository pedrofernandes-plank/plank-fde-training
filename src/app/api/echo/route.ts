import { echoRequestSchema, type EchoResponse } from "./types";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const result = echoRequestSchema.safeParse(body);

  if (!result.success) {
    return Response.json({ issues: result.error.issues }, { status: 400 });
  }

  return Response.json({
    message: result.data.message,
  } satisfies EchoResponse);
}
