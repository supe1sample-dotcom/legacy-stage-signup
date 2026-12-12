import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { eventConfig, type FieldConfig } from "@/config/event";
import { submitRegistration } from "@/lib/registration.functions";
import {
  isFieldVisible,
  validateField,
  validateRegistration,
  type RegistrationValues,
} from "@/lib/registration";
import { Modal } from "./Modal";
import { Ornament } from "./primitives";

const FIELDS = eventConfig.registration.fields;

function Field({
  field,
  value,
  error,
  disabled,
  onChange,
  onBlur,
}: {
  field: FieldConfig;
  value: string;
  error: string | undefined;
  disabled: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
}) {
  const id = `reg-${field.name}`;
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: field.name,
    value,
    disabled,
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
  const [values, setValues] = useState<RegistrationValues>({ activity: activityName });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [received, setReceived] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const submit = useServerFn(submitRegistration);
  const mutation = useMutation({
    mutationFn: (payload: RegistrationValues) => submit({ data: { values: payload } }),
    onSuccess: (result) => {
      switch (result.status) {
        case "received":
          setReceived(true);
          break;
        case "invalid":
          setErrors(result.errors);
          break;
        case "duplicate":
          setFailure(
            "A registration with this name and class already exists for this activity. Message the organizers if you need to change it.",
          );
          break;
        case "closed":
          setFailure("Registration for this activity is not open right now.");
          break;
        default:
          setFailure("We could not submit your registration. Your details are still here.");
      }
    },
    onError: () => {
      setFailure("We could not submit your registration. Your details are still here.");
    },
  });

  const submitting = mutation.isPending;
  const chosenActivity = values["activity"] ?? activityName;
  const dirty = FIELDS.some(
    (field) => field.name !== "activity" && (values[field.name] ?? "").trim() !== "",
  );

  const handleOpenChange = (next: boolean) => {
    if (next) {
      onOpenChange(true);
      return;
    }
    if (submitting) return;
    if (dirty && !received && !confirmDiscard) {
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

  const send = () => {
    const found = validateRegistration(FIELDS, values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first !== undefined) {
      document.getElementById(`reg-${first}`)?.focus();
      return;
    }
    setFailure(null);
    mutation.mutate(values);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!submitting) send();
  };

  return (
    <Modal open={open} onOpenChange={handleOpenChange} title="Activity registration" size="full">
      {received ? (
        <div className="py-8 text-center">
          <Ornament className="mx-auto" />
          <h3 className="mt-8 font-display text-4xl text-ivory sm:text-5xl">
            Registration Received.
          </h3>
          <p className="mt-4 text-base text-muted-foreground">
            Your registration for {chosenActivity} has been submitted.
          </p>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {eventConfig.registration.requiresApproval
              ? "The organizers will review it and get in touch to confirm your slot. "
              : ""}
            This is not an entry pass.
          </p>
          <button
            type="button"
            className="btn-legacy btn-legacy-solid mt-10"
            onClick={() => onOpenChange(false)}
          >
            Done
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={onSubmit}>
          <p className="label-caps">Activity registration</p>
          <h3 className="mt-3 font-display text-4xl text-ivory">Make Your Mark.</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            One form for every activity. Registering here does not give you entry; your pass comes
            from the organizers. Fields marked <span className="text-gold">*</span> are required.
          </p>

          <div className="mt-8 grid gap-6">
            {FIELDS.filter((field) => isFieldVisible(field, values)).map((field) => (
              <Field
                key={field.name}
                field={field}
                value={values[field.name] ?? ""}
                error={errors[field.name]}
                disabled={submitting}
                onChange={(value) => setValue(field.name, value)}
                onBlur={() => validateOnBlur(field)}
              />
            ))}
          </div>

          {failure !== null ? (
            <div role="alert" className="mt-6 border border-destructive/60 p-4">
              <p className="text-sm text-ivory">{failure}</p>
              <button type="button" className="btn-legacy mt-4 min-h-11" onClick={send}>
                Try Again
              </button>
            </div>
          ) : null}

          {confirmDiscard ? (
            <div role="alertdialog" aria-label="Discard registration" className="mt-6 border border-gold/50 p-4">
              <p className="text-sm text-ivory">
                Close without submitting? What you have entered will be lost.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="btn-legacy min-h-11"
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
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="btn-legacy btn-legacy-solid mt-8 w-full"
          >
            {submitting ? (
              <>
                <Loader2 aria-hidden="true" className="size-4 animate-spin" /> Submitting…
              </>
            ) : (
              "Submit Registration"
            )}
          </button>
        </form>
      )}
    </Modal>
  );
}
