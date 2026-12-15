import { describe, expect, it } from "vitest";
import { POST } from "./route";
import { echoResponseSchema } from "./types";

function post(body: string) {
  return POST(
    new Request("http://localhost/api/echo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    }),
  );
}

describe("POST /api/echo", () => {
  it("echoes the message", async () => {
    const response = await post(JSON.stringify({ message: "hello" }));

    expect(response.status).toBe(200);
    expect(echoResponseSchema.parse(await response.json())).toEqual({
      message: "hello",
    });
  });

  it("answers 400 with the issues on invalid input", async () => {
    const response = await post(JSON.stringify({ message: "" }));
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.issues[0].path).toEqual(["message"]);
  });
});
