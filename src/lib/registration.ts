import type { FieldConfig } from "@/config/event";

export type RegistrationValues = Record<string, string>;

export function isFieldVisible(field: FieldConfig, values: RegistrationValues): boolean {
  if (field.showWhen === null) return true;
  return (values[field.showWhen.field] ?? "") === field.showWhen.equals;
}

export function validateField(field: FieldConfig, values: RegistrationValues): string | null {
  if (!isFieldVisible(field, values)) return null;
  const value = (values[field.name] ?? "").trim();
  if (value === "") return field.required ? `${field.label} is required.` : null;
  if (value.length > field.maxLength) return `Keep this under ${field.maxLength} characters.`;
  if (field.type === "select" && !field.options.includes(value)) {
    return "Choose one of the options.";
  }
  return null;
}

/** Field name -> message, only for fields that fail. */
export function validateRegistration(
  fields: FieldConfig[],
  values: RegistrationValues,
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const field of fields) {
    const message = validateField(field, values);
    if (message !== null) errors[field.name] = message;
  }
  return errors;
}

/** Trimmed answers for the visible fields only; hidden and empty ones are dropped. */
export function cleanValues(fields: FieldConfig[], values: RegistrationValues): RegistrationValues {
  const cleaned: RegistrationValues = {};
  for (const field of fields) {
    if (!isFieldVisible(field, values)) continue;
    const value = (values[field.name] ?? "").trim();
    if (value !== "") cleaned[field.name] = value;
  }
  return cleaned;
}

const normalise = (text: string) => text.trim().toLowerCase().replace(/\s+/g, " ");

export function toActivityId(activityName: string): string {
  return normalise(activityName).replace(/[^a-z0-9]+/g, "-");
}

/** The same person (name + class) may register once per activity. */
export function toDedupeKey(values: RegistrationValues): string {
  return `${normalise(values["participantName"] ?? "")}|${normalise(values["classSection"] ?? "")}`;
}
