import { saveRegistration, startRegistration, RegistrationIssue } from "@/lib/saveRegistration";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { eventConfig, type FieldConfig } from "@/config/event";
import {
  isFieldVisible,
  validateField,
  validateRegistration,
  type RegistrationValues,
} from "@/lib/registration";
import { Modal } from "./Modal";

const FIELDS = eventConfig.registration.fields;

function Field({
  field,
  value,
  error,
  onChange,
  onBlur,
}: {
  field: FieldConfig;
  value: string;
  error: string | undefined;
  onChange: (value: string) => void;
  onBlur: () => void;
}) {
  const id = `reg-${field.name}`;
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: field.name,
    value,
    onBlur,
    "aria-invalid": error !== undefined,
    "aria-describedby": error !== undefined ? errorId : undefined,
    "aria-required": field.required,
    className: "field-legacy mt-2",
  };

  return (
    <div>
      <label htmlFor={id} className="text-xs tracking-[0.18em] text-ivory uppercase">
        {field.label}
        {field.required ? (
          <span className="text-gold"> *</span>
        ) : (
          <span className="text-muted-foreground normal-case"> (optional)</span>
        )}
      </label>
      {field.type === "select" ? (
        <select {...shared} onChange={(event) => onChange(event.target.value)}>
          <option value="">{field.placeholder}</option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <textarea
          {...shared}
          rows={3}
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          {...shared}
          type="text"
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {error !== undefined ? (
        <p id={errorId} role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Remount with a new `key` each time it opens so the form starts clean. */
export function RegistrationDialog({
  open,
  onOpenChange,
  activityName,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activityName: string;
}) {
  const reduced = useReducedMotion();
  const [values, setValues] = useState<RegistrationValues>({ activity: activityName });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const [saving, setSaving] = useState(false);
  const [registrationId, setRegistrationId] = useState<string | null>(null);
  const saved = registrationId !== null;
  const ticket = useRef<Promise<string | null> | null>(null);
  const trap = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (open) ticket.current = startRegistration().catch(() => null);
  }, [open]);
  const keep = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (confirmDiscard) keep.current?.focus();
  }, [confirmDiscard]);
  const dirty = FIELDS.some(
    (field) => field.name !== "activity" && (values[field.name] ?? "").trim() !== "",
  );

  const handleOpenChange = (next: boolean) => {
    if (next) {
      onOpenChange(true);
      return;
    }
    if (saving) return;
    if (dirty && !saved) {
      if (confirmDiscard) {
        setConfirmDiscard(false);
        return;
      }
      setConfirmDiscard(true);
      return;
    }
    onOpenChange(false);
  };

  const setValue = (name: string, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    setFailure(null);
    if (errors[name] !== undefined) {
      const field = FIELDS.find((f) => f.name === name);
      const message = field ? validateField(field, next) : null;
      const { [name]: _removed, ...rest } = errors;
      setErrors(message === null ? rest : { ...rest, [name]: message });
    }
  };

  const validateOnBlur = (field: FieldConfig) => {
    const message = validateField(field, values);
    const { [field.name]: _removed, ...rest } = errors;
    setErrors(message === null ? rest : { ...rest, [field.name]: message });
  };

  const send = async () => {
    if (saving || saved) return;
    const found = validateRegistration(FIELDS, values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first !== undefined) {
      document.getElementById(`reg-${first}`)?.focus();
      return;
    }
    setSaving(true);
    setFailure(null);
    try {
      const token = await ticket.current;
      if (!token) {
        ticket.current = startRegistration().catch(() => null);
        throw new Error("No ticket");
      }
      const id = await saveRegistration(values, token, trap.current?.value ?? "");
      if (id === null) {
        setFailure("Registration is full. Please contact the organizers.");
        return;
      }
      setRegistrationId(id);
    } catch (error) {
      if (error instanceof RegistrationIssue) {
        if (error.cause === "expired") ticket.current = startRegistration().catch(() => null);
        setFailure(error.message);
        return;
      }
      setFailure(
        "We couldn’t confirm your registration. Your answers are still here. Check your connection and try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!confirmDiscard) void send();
  };

  return (
    <Modal open={open} onOpenChange={handleOpenChange} title="Activity registration" size="full">
      {saved ? (
        <div role="status">
          <h3 className="font-display text-4xl text-ivory">Registration received</h3>
          <div className="mt-6 border border-gold/40 bg-background/40 p-5 text-center">
            <p className="label-caps">Registration ID</p>
            <p className="mt-2 font-cinzel text-5xl tracking-[0.15em] text-gold select-all">
              {registrationId}
            </p>
            <p className="mt-2 text-sm text-ivory">Save this ID for your records.</p>
          </div>
          <p className="mt-4">
            Your activity registration has been saved. Entry passes are arranged separately with the
            organizers.
          </p>
          <button className="btn-legacy mt-6" type="button" onClick={() => onOpenChange(false)}>
            Done
          </button>
        </div>
      ) : (
        <form aria-busy={saving} autoComplete="off" noValidate onSubmit={onSubmit}>
          <p className="label-caps">Activity registration</p>
          <h3 className="mt-3 font-display text-4xl text-ivory">Make Your Mark.</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            One form for every activity. Registering here does not give you entry; your pass comes
            from the organizers. Fields marked <span className="text-gold">*</span> are required.
          </p>

          <input
            type="text"
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
            name="website"
            ref={trap}
            autoComplete="off"
          />
          <fieldset disabled={saving}>
            <motion.div
              layout={reduced ? false : "size"}
              transition={{ duration: 0.25 }}
              className="mt-8 grid gap-6"
            >
              {FIELDS.filter((field) => isFieldVisible(field, values)).map((field) => (
                <Field
                  key={field.name}
                  field={field}
                  value={values[field.name] ?? ""}
                  error={errors[field.name]}
                  onChange={(value) => setValue(field.name, value)}
                  onBlur={() => validateOnBlur(field)}
                />
              ))}
            </motion.div>
          </fieldset>

          <p className="mt-5 text-xs leading-5 text-muted-foreground">
            The organizers use these details to coordinate activities and contact participants. Only
            share group details with permission. For corrections or removal, contact the organizers.
          </p>
          {failure !== null ? (
            <div role="alert" className="mt-6 border border-destructive/60 p-4">
              <p className="text-sm text-ivory">{failure}</p>
            </div>
          ) : null}

          {confirmDiscard ? (
            <div
              role="alertdialog"
              aria-label="Discard registration"
              className="mt-6 border border-gold/50 p-4"
            >
              <p className="text-sm text-ivory">
                Close without submitting? What you have entered will be lost.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="btn-legacy min-h-11"
                  ref={keep}
                  onClick={() => setConfirmDiscard(false)}
                >
                  Keep Editing
                </button>
                <button
                  type="button"
                  className="btn-legacy min-h-11"
                  onClick={() => onOpenChange(false)}
                >
                  Discard
                </button>
              </div>
            </div>
          ) : (
            <button
              disabled={saving}
              type="submit"
              className="btn-legacy btn-legacy-solid mt-8 w-full"
            >
              {saving ? "Submitting…" : "Submit Registration"}
            </button>
          )}
        </form>
      )}
    </Modal>
  );
}
