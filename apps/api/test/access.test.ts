import { describe, expect, it } from "vitest";
import { actorFromClaims } from "../src/auth/access";

const env = { OWNER_EMAIL: "Owner@Example.com", ROUTINE_ACCESS_CLIENT_ID: "abc.access" };

describe("actorFromClaims", () => {
  it("maps the owner email to me, case-insensitively", () => {
    expect(actorFromClaims({ email: "owner@example.com" }, env)).toBe("me");
  });
  it("refuses any other email", () => {
    expect(actorFromClaims({ email: "someone@example.com" }, env)).toBeNull();
  });
  it("maps the routine service token to routine", () => {
    expect(actorFromClaims({ common_name: "abc.access" }, env)).toBe("routine");
    expect(actorFromClaims({ common_name: "other.access" }, env)).toBeNull();
  });
  it("fails closed when not configured", () => {
    expect(actorFromClaims({ email: "owner@example.com" }, {})).toBeNull();
    expect(actorFromClaims({ common_name: "abc.access" }, {})).toBeNull();
  });
});
