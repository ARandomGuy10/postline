// node --test runner/  (run by `npm test` from the repo root)
import assert from "node:assert/strict";
import { test } from "node:test";

process.env.CF_ACCESS_CLIENT_ID = "abc123def456.access";
process.env.CF_ACCESS_CLIENT_SECRET = "s3cr3t-value-0123456789";
const { toEvents, redact, usageOf, parseEnrichment, cleanEnrichment } = await import("./postline-runner.mjs");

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

const { verdict } = await import("./guard.mjs");
const { claudeArgs, parseMcpList, skillMeta, toolsetOf } = await import("./postline-runner.mjs");

test("guard allows only picked connectors and skills, and never posting", () => {
  const policy = { connectors: ["claude.ai Notion", "Buffer", "exa"], skills: ["marketing:seo-audit"] };
  assert.equal(verdict("mcp__claude_ai_Notion__notion-search", {}, policy), null);
  assert.equal(verdict("mcp__exa__web_search_exa", {}, policy), null);
  assert.match(verdict("mcp__Vercel__list_projects", {}, policy), /isn't picked/);
  // A scheduler connector is read-only, whatever the tool is called.
  assert.equal(verdict("mcp__Buffer__list_posts", {}, policy), null);
  assert.match(verdict("mcp__Buffer__create_post", {}, policy), /only read/);
  assert.match(verdict("mcp__Buffer__upload_asset", {}, policy), /only read/);
  // Anywhere else, verbs that reach people are blocked.
  assert.match(verdict("mcp__exa__send_email", {}, policy), /posts, sends or schedules/);
  assert.match(verdict("mcp__claude_ai_Notion__publish_page", {}, policy), /posts, sends or schedules/);
  assert.equal(verdict("Skill", { skill: "marketing:seo-audit" }, policy), null);
  assert.match(verdict("Skill", { skill: "deploy" }, policy), /isn't picked/);
  assert.equal(verdict("Bash", { command: "curl x" }, policy), null);
});

test("runner maps step tools to Claude Code and seals runs that pick nothing of the owner's", () => {
  const sealed = claudeArgs("p", toolsetOf({}), "auto");
  assert.equal(sealed[sealed.indexOf("--tools") + 1], "Bash,WebSearch,WebFetch");
  assert.ok(sealed.includes("--strict-mcp-config"));
  assert.equal(sealed[sealed.indexOf("--setting-sources") + 1], "project");

  const open = claudeArgs("p", toolsetOf({ toolset: { tools: ["search", "files", "agents", "connectors", "bogus"], connectors: ["claude.ai Notion", "bad\nname"], skills: [] } }), "auto");
  assert.equal(open[open.indexOf("--tools") + 1], "Bash,WebSearch,Read,Write,Edit,Glob,Grep,Agent");
  assert.equal(open[open.indexOf("--setting-sources") + 1], "user,project,local");
  assert.ok(!open.includes("--strict-mcp-config"));
  assert.ok(!open.includes("mcp__*"));

  const strict = claudeArgs("p", toolsetOf({ toolset: { tools: ["search", "connectors"], connectors: ["claude.ai Notion"], skills: [] } }), "strict");
  assert.ok(strict.includes("mcp__claude_ai_Notion"));
  assert.ok(strict.includes("dontAsk"));
});

test("runner reads what the computer has", () => {
  assert.deepEqual(parseMcpList("Checking MCP server health...\n\nclaude.ai Notion: https://mcp.notion.com/mcp - ✓ Connected\nexa: npx exa - ✗ Failed to connect"), [
    { name: "claude.ai Notion", ok: true },
    { name: "exa", ok: false },
  ]);
  assert.deepEqual(skillMeta("---\nname: seo\ndescription: \"Does SEO\"\n---\nbody"), { name: "seo", desc: "Does SEO" });
});

test("reads what the run used from Claude Code's result line", () => {
  const u = usageOf({
    type: "result",
    subtype: "success",
    total_cost_usd: 1.23456,
    duration_ms: 812345,
    num_turns: 42,
    usage: { input_tokens: 1200, output_tokens: 9000, cache_read_input_tokens: 150000, cache_creation_input_tokens: 20000 },
    modelUsage: { "claude-haiku-5-5": { outputTokens: 100 }, "claude-opus-5-5": { outputTokens: 8900 } },
  });
  assert.deepEqual(u, { source: "claude-code", inputTokens: 1200, outputTokens: 9000, cacheReadTokens: 150000, cacheWriteTokens: 20000, costUsd: 1.2346, durationMs: 812345, turns: 42, model: "claude-opus-5-5" });
  assert.equal(usageOf({ type: "assistant", message: { content: [] } }), null);
  assert.equal(usageOf({ type: "result" }), null);
});

test("reads the last JSON object of a link read, and keeps only known fields", () => {
  const answer = 'I found it. {"draft":1}\nHere it is:\n{"title":"Reel","views":1200.6,"usualViews":"lots","lengthSeconds":31.5,"extra":"x","summary":"token abc123def456.access"}';
  const v = cleanEnrichment(parseEnrichment(answer));
  assert.deepEqual(v, { title: "Reel", summary: "token [hidden]", lengthSeconds: 31.5, views: 1201 });
  assert.equal(parseEnrichment("no json here"), null);
  assert.deepEqual(cleanEnrichment(parseEnrichment('{"error":"Private account"}')), { error: "Private account" });
});

const lib = await import("./library.mjs");

test("library: knows photos and videos by extension and keys files by path, size and time", () => {
  assert.equal(lib.kindOf("Clip.MOV"), "video");
  assert.equal(lib.kindOf("IMG_1.heic"), "photo");
  assert.equal(lib.kindOf("notes.txt"), null);
  const k = lib.fileKey("Bali/a.mov", 1000, 1700000000000.7);
  assert.match(k, /^[a-f0-9]{32}$/);
  assert.equal(k, lib.fileKey("Bali/a.mov", 1000, 1700000000000.2));
  assert.notEqual(k, lib.fileKey("Bali/a.mov", 1001, 1700000000000));
  assert.deepEqual(lib.stillTimes(20), [3, 10, 17]);
  assert.deepEqual(lib.stillTimes(1), [0]);
});

test("library: reads ffprobe and Whisper output", () => {
  const p = lib.parseProbe({
    format: { duration: "14.2133", tags: { creation_time: "2026-11-03T08:12:00.000000Z" } },
    streams: [{ codec_type: "video", width: 1920, height: 1080, tags: { rotate: "90" } }, { codec_type: "audio" }],
  });
  assert.deepEqual(p, { durationS: 14.21, width: 1080, height: 1920, takenAt: "2026-11-03T08:12:00.000Z", audio: true });
  const w = lib.parseWhisper({ text: " Hi there. Welcome back. ", segments: [{ start: 0, end: 1.234, text: " Hi there." }, { start: 1.3, end: 2.5, text: " Welcome back." }] });
  assert.equal(w.transcript, "Hi there. Welcome back.");
  assert.deepEqual(w.moments[1], { at: 1.3, end: 2.5, text: "Welcome back." });
  assert.deepEqual(lib.parseWhisper({ text: "", segments: [] }), {});
});

test("library: takes Claude's descriptions and falls back to the file name", () => {
  const said = lib.parseDescriptions('Done.\n{"items":[{"key":"abc","name":"Sunset <b>pan</b>","tags":["Golden Hour","#calm"],"folder":"Travel","description":"Warm light"}]}');
  assert.equal(said.length, 1);
  const f = { key: "abc", rel: "Bali/IMG_0042_final.mov", kind: "video", size: 10, born: Date.parse("2026-01-02T00:00:00Z") };
  const it = lib.toItem(f, { durationS: 14, thumb: "data:image/jpeg;base64,AA==" }, said[0]);
  assert.deepEqual(it, { key: "abc", path: "Bali/IMG_0042_final.mov", kind: "video", name: "Sunset pan", description: "Warm light", tags: ["golden-hour", "calm"], bytes: 10, takenAt: "2026-01-02T00:00:00.000Z", folder: "Travel", durationS: 14, thumb: "data:image/jpeg;base64,AA==" });
  assert.equal(lib.toItem(f, {}, undefined).name, "IMG 0042 final");
  assert.deepEqual(lib.parseDescriptions("no json here"), []);
});

const setup = await import("./setup.mjs");

test("setup: builds one install command per package manager", () => {
  assert.deepEqual(setup.installCommand("brew", ["ffmpeg", "yt-dlp"]), ["brew", ["install", "ffmpeg", "yt-dlp"]]);
  assert.deepEqual(setup.installCommand("apt", ["ffmpeg"]), ["sudo", ["apt-get", "install", "-y", "ffmpeg"]]);
  assert.deepEqual(setup.installCommand("winget", ["Gyan.FFmpeg"]).at(1).slice(-2), ["--id", "Gyan.FFmpeg"]);
  assert.equal(setup.installCommand(null, ["ffmpeg"]), null);
  assert.equal(setup.installCommand("brew", []), null);
  assert.deepEqual(setup.TOOLS.map((t) => t.id), ["claude", "ffmpeg", "ytdlp", "whisper"]);
});

test("chat: plain-words activity, sealed arguments, prompt and answer", async () => {
  const { activityOf, chatArgs, chatPrompt, chatAnswer } = await import("./postline-runner.mjs");
  assert.equal(activityOf("mcp__postline__edit_post"), "Editing a post");
  assert.equal(activityOf("mcp__postline__something_new"), "Working in Postline");
  assert.equal(activityOf("WebSearch"), "Searching the web");
  assert.equal(activityOf("Bash"), null);

  const args = chatArgs("hi", "/tmp/x.json");
  assert.ok(args.includes("--strict-mcp-config"));
  assert.equal(args[args.indexOf("--tools") + 1], "WebSearch,WebFetch");
  assert.equal(args[args.indexOf("--permission-mode") + 1], "dontAsk");
  assert.ok(args.includes("mcp__postline"));

  const p = chatPrompt("{{PROJECT}} | {{SCREEN}} | {{POST}} | {{HISTORY}} | {{REQUEST}} | {{OTHER}}", {
    text: "Fill the weekend", screen: "review", postId: null, project: { name: "NetWorthTrackr", slug: "nwt" }, history: [{ you: "Hi", claude: "Hello" }],
  });
  assert.equal(p, "NetWorthTrackr (nwt) | review | none | - You: Hi\n  Claude: Hello | Fill the weekend | {{OTHER}}");

  assert.deepEqual(chatAnswer('Done.\n{"reply": "Edited Tuesday\'s post.", "next": ["Fill Sunday too", 3, ""]}'), { reply: "Edited Tuesday's post.", next: ["Fill Sunday too"] });
  assert.deepEqual(chatAnswer("Just text"), { reply: "Just text", next: [] });
  assert.equal(chatAnswer("Key s3cr3t-value-0123456789").reply, "Key [hidden]");
});
