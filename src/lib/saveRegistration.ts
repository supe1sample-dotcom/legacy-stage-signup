import { eventConfig } from "@/config/event";
import { cleanValues, type RegistrationValues } from "./registration";

async function post(name: string, body: object) {
  const url: unknown = import.meta.env["VITE_SUPABASE_URL"];
  const key: unknown = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (typeof url !== "string" || typeof key !== "string" || !key.startsWith("sb_publishable_"))
    throw new Error("Registration unavailable");
  return fetch(url + "/rest/v1/rpc/" + name, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
}

export async function startRegistration() {
  const response = await post("registration_ticket", {});
  if (!response.ok) throw new Error("Registration unavailable");
  const ticket: unknown = await response.json();
  if (typeof ticket !== "string") throw new Error("No registration ticket");
  return ticket;
}

const messages = {
  wait: "Please wait a moment before submitting.",
  duplicate:
    "These details match an existing registration. Contact the organizers if you need help.",
  invalid: "Check your details and enter an Instagram username or phone number.",
  expired: "Your form has been refreshed. Please wait a few seconds and submit again.",
  limited: "Too many registrations. Please wait a few minutes before trying again.",
};
export class RegistrationIssue extends Error {}
export async function saveRegistration(
  values: RegistrationValues,
  ticket: string,
  website: string,
) {
  const response = await post("secure_registration", {
    answers: cleanValues(eventConfig.registration.fields, values),
    ticket,
    website,
  });
  if (response.status === 409) return null;
  if (!response.ok) throw new Error("Registration was not confirmed");
  const result: unknown = await response.json();
  for (const [code, message] of Object.entries(messages)) {
    if (result === code) throw new RegistrationIssue(message, { cause: code });
  }
  if (typeof result !== "string" || !/^\d{3}$/.test(result))
    throw new Error("Missing registration ID");
  return result;
}
