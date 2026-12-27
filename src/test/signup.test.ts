import { describe, expect, it } from "vitest";

import { signupSchema } from "@/lib/signup";

const valid = { name: "Sam", email: "sam@example.com", kind: "waitlist", message: "", lang: "nl", trap: "" };

describe("signups", () => {
  it("keeps a name and an e-mail address for every signup", () => {
    expect(signupSchema.safeParse(valid).success).toBe(true);
    expect(signupSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
    expect(signupSchema.safeParse({ ...valid, email: "sam" }).success).toBe(false);
  });

  it("takes signups for the waiting list, Rangers, cities and partners only", () => {
    for (const kind of ["waitlist", "ranger", "city", "partner"]) {
      expect(signupSchema.safeParse({ ...valid, kind }).success).toBe(true);
    }
    expect(signupSchema.safeParse({ ...valid, kind: "other" }).success).toBe(false);
  });
});
