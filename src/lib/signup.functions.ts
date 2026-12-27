import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { signupSchema } from "./signup";

// Public on purpose: visitors sign up without an account. It only inserts, never reads.
export const submitSignup = createServerFn({ method: "POST" })
  .inputValidator((input) => signupSchema.parse(input))
  .handler(async ({ data }) => {
    const { name, email, kind, message, lang, trap } = data;
    const id = crypto.randomUUID();

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("signups")
      .insert({ id, name, email, kind, lang, message: message || null });
    if (error) {
      console.error("signup insert failed:", error.message);
      return { ok: false };
    }
    if (trap) return { ok: true }; // a bot: stored, not emailed

    const apiKey = process.env["LOVABLE_API_KEY"];
    if (apiKey) {
      await notifyOwner(
        {
          subject: "Nieuwe inschrijving op de VION-site",
          text: `Type: ${kind}\nNaam: ${name}\nE-mail: ${email}\nTaal: ${lang}\n\n${message}`,
          replyTo: email,
        },
        { apiKey, idempotencyKey: `signup-${id}` },
      );
    }
    return { ok: true };
  });
