import { afterEach, expect, it, vi } from "vitest";
import { saveRegistration } from "@/lib/saveRegistration";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it("sends only visible answers and requires an insert confirmation", async () => {
  vi.stubEnv("VITE_SUPABASE_URL", "https://example.invalid");
  vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test");
  const request = vi
    .fn()
    .mockResolvedValueOnce({ status: 403 })
    .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve("007") });
  vi.stubGlobal("fetch", request);
  const answers = {
    participantName: " Example ",
    classSection: "12 A",
    activity: "Dance",
    participation: "Solo",
    contact: "@example",
    teamMembers: "Hidden",
    notes: " ",
  };
  await expect(saveRegistration(answers, "token", "")).rejects.toThrow();
  expect(await saveRegistration(answers, "token", "")).toBe("007");
  expect(request).toHaveBeenLastCalledWith(
    "https://example.invalid/rest/v1/rpc/secure_registration",
    expect.objectContaining({
      method: "POST",
      body: JSON.stringify({
        answers: {
          participantName: "Example",
          classSection: "12 A",
          activity: "Dance",
          participation: "Solo",
          contact: "@example",
        },
        ticket: "token",
        website: "",
      }),
    }),
  );
});

it.each(["wait", "invalid", "duplicate", "expired", "limited"])(
  "does not confirm a %s response",
  async (result) => {
    vi.stubEnv("VITE_SUPABASE_URL", "https://example.invalid");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(result) }),
    );
    await expect(saveRegistration({}, "token", "")).rejects.toMatchObject({ cause: result });
  },
);
