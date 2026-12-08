// node --test runner/  (run by `npm test` from the repo root)
import assert from "node:assert/strict";
import { test } from "node:test";

process.env.CF_ACCESS_CLIENT_ID = "abc123def456.access";
process.env.CF_ACCESS_CLIENT_SECRET = "s3cr3t-value-0123456789";
const { toEvents, redact } = await import("./postline-runner.mjs");

test("maps searches, API calls and notes", () => {
  const ev = toEvents({
    type: "assistant",
    message: {
      content: [
        { type: "text", text: "Looking for FX news" },
        { type: "tool_use", name: "WebSearch", input: { query: "EUR USD December" } },
        { type: "tool_use", name: "Bash", input: { command: "curl -s $POSTLINE_API/agent/context", description: "Read rules" } },
      ],
    },
  });
  assert.deepEqual(ev.map((e) => e.type), ["note", "search", "api"]);
  assert.equal(ev[1].text, "Searched: EUR USD December");
});

test("flags tool errors and Postline error bodies", () => {
  const ev = toEvents({
    type: "user",
    message: { content: [{ type: "tool_result", content: "denied", is_error: true }, { type: "tool_result", content: '{"error":{"code":"forbidden"}}' }] },
  });
  assert.deepEqual(ev.map((e) => e.type), ["error", "error"]);
});

test("never logs the service token", () => {
  const leaked = redact("curl -H 'CF-Access-Client-Secret: s3cr3t-value-0123456789' -H 'CF-Access-Client-Id: abc123def456.access'");
  assert.ok(!leaked.includes("s3cr3t-value"));
  assert.ok(!leaked.includes("abc123def456"));
});
