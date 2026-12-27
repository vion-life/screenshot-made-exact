import { z } from "zod";

export const SIGNUP_KINDS = ["waitlist", "ranger", "city", "partner"] as const;
export type SignupKind = (typeof SIGNUP_KINDS)[number];

export function isSignupKind(value: unknown): value is SignupKind {
  return SIGNUP_KINDS.some((kind) => kind === value);
}

/** Shared by the form and the server, so both accept exactly the same input. */
export const signupSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().max(255).pipe(z.email()),
  kind: z.enum(SIGNUP_KINDS),
  message: z.string().trim().max(1000),
  lang: z.enum(["nl", "fr", "en"]),
  /** Hidden field: people leave it empty, bots tend to fill it. */
  trap: z.string().max(200),
});

export type SignupInput = z.input<typeof signupSchema>;
