import type { Env } from "../env";
import { ApiError } from "./errors";

// Encrypts per-workspace keys (scheduler, AI, routine tokens) before they reach
// D1, with AES-GCM and a key held only as the SETTINGS_KEY Worker secret.
// The workspace and setting name are bound as additional data, so a stored
// value can't be copied to another row and still decrypt.

const PREFIX = "v1";

async function aesKey(env: Env): Promise<CryptoKey> {
  const raw = env.SETTINGS_KEY ? b64decode(env.SETTINGS_KEY) : null;
  if (!raw || raw.length !== 32) {
    throw new ApiError(503, "settings_key_missing", "Keys can't be saved yet. Set the SETTINGS_KEY Worker secret (openssl rand -base64 32) and redeploy");
  }
  return crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
}

const aad = (ws: string, key: string) => new TextEncoder().encode(`${ws}:${key}`);

export async function encryptSetting(env: Env, ws: string, key: string, plaintext: string): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: aad(ws, key) }, await aesKey(env), new TextEncoder().encode(plaintext));
  return `${PREFIX}:${b64encode(iv)}:${b64encode(new Uint8Array(ct))}`;
}

export async function decryptSetting(env: Env, ws: string, key: string, stored: string): Promise<string> {
  const [prefix, iv, ct] = stored.split(":");
  if (prefix !== PREFIX || !iv || !ct) throw new ApiError(500, "settings_corrupt", `Stored ${key} can't be read. Save it again`);
  try {
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64decode(iv)!, additionalData: aad(ws, key) }, await aesKey(env), b64decode(ct)!);
    return new TextDecoder().decode(pt);
  } catch (err) {
    if (err instanceof ApiError) throw err;
    throw new ApiError(500, "settings_corrupt", `Stored ${key} can't be read (was SETTINGS_KEY changed?). Save it again`);
  }
}

function b64encode(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s);
}

function b64decode(s: string): Uint8Array<ArrayBuffer> | null {
  try {
    const bin = atob(s);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}
