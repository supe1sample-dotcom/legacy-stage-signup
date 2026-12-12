import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

import { eventConfig, OTHER_ACTIVITY } from "@/config/event";
import type { Database } from "@/integrations/supabase/types";
import { cleanValues, toActivityId, toDedupeKey, validateRegistration } from "./registration";

export type SubmitRegistrationResult =
  | { status: "received" }
  | { status: "invalid"; errors: Record<string, string> }
  | { status: "duplicate" }
  | { status: "closed" }
  | { status: "unavailable" };

const inputSchema = z.object({
  values: z.record(z.string().max(60), z.string().max(2000)),
});

export const submitRegistration = createServerFn({ method: "POST" })
  .inputValidator((data) => inputSchema.parse(data))
  .handler(async ({ data }): Promise<SubmitRegistrationResult> => {
    const fields = eventConfig.registration.fields;
    const errors = validateRegistration(fields, data.values);
    if (Object.keys(errors).length > 0) return { status: "invalid", errors };

    const values = cleanValues(fields, data.values);
    const activityName = values["activity"] ?? "";
    if (activityName !== OTHER_ACTIVITY) {
      const activity = eventConfig.activities.find((a) => a.name === activityName);
      if (activity?.registration !== "open") return { status: "closed" };
    }

    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) return { status: "unavailable" };

    const supabase = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
            headers.delete("Authorization");
          }
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { error } = await supabase.from("activity_registrations").insert({
      activity_id: toActivityId(activityName),
      participant_name: values["participantName"] ?? "",
      fields: values,
      dedupe_key: toDedupeKey(values),
    });

    if (error) {
      if (error.code === "23505") return { status: "duplicate" };
      console.error("Registration insert failed", error.code, error.message);
      return { status: "unavailable" };
    }
    return { status: "received" };
  });
