import { describe, expect, it } from "vitest";

import { eventConfig } from "@/config/event";
import { getCountdownParts, getEventPhase } from "@/lib/countdown";
import { cleanValues, toDedupeKey, validateRegistration } from "@/lib/registration";

const fields = eventConfig.registration.fields;
const solo = {
  participantName: "Asha Rao",
  classSection: "12 B",
  activity: "Dance",
  participation: "Solo",
  contact: "@asha",
};

describe("activity registration rules", () => {
  it("accepts a complete solo registration", () => {
    expect(validateRegistration(fields, solo)).toEqual({});
  });

  it("reports each missing required field", () => {
    const errors = validateRegistration(fields, { ...solo, participantName: "  ", classSection: "" });
    expect(Object.keys(errors).toSorted()).toEqual(["classSection", "participantName"]);
  });

  it("requires group name and members only for a group", () => {
    const errors = validateRegistration(fields, { ...solo, participation: "Group" });
    expect(Object.keys(errors).toSorted()).toEqual(["teamMembers", "teamName"]);
  });

  it("rejects an activity that is not on the list", () => {
    expect(validateRegistration(fields, { ...solo, activity: "Juggling" })).toHaveProperty("activity");
  });

  it("drops answers for hidden fields", () => {
    const cleaned = cleanValues(fields, { ...solo, teamName: "Leftover" });
    expect(cleaned).not.toHaveProperty("teamName");
  });

  it("treats the same name and class as the same person", () => {
    expect(toDedupeKey({ participantName: " asha  RAO ", classSection: "12 b" })).toBe(
      toDedupeKey(solo),
    );
  });
});

describe("countdown", () => {
  const start = Date.parse("2026-12-21T12:00:00+05:30");

  it("counts down to 12 PM IST on 21 December 2026", () => {
    const now = Date.parse("2026-12-20T10:58:57+05:30");
    expect(getCountdownParts(now, start)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 3 });
  });

  it("never shows negative values after the start", () => {
    expect(getCountdownParts(start + 5000, start)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });

  it("is live from the start and ended only once concluded", () => {
    expect(getEventPhase(start - 1, start, false)).toBe("before");
    expect(getEventPhase(start, start, false)).toBe("live");
    expect(getEventPhase(start + 1, start, true)).toBe("ended");
  });
});
