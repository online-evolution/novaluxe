"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { sendContactMessage, type ContactField, type ContactState } from "@/app/(site)/contact/actions";
import { actionClass } from "@/components/ui/action";

/**
 * Contactformulier: naam, e-mailadres en bericht verplicht, telefoon optioneel.
 * Het bericht komt in het beheer bij Jessie (Berichten).
 * Met een verborgen veld en een tijdcontrole tegen spam, zoals bij het
 * afspraakformulier.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(sendContactMessage, {});
  const startedAt = useRef<HTMLInputElement>(null);
  const thanks = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state.sent) thanks.current?.focus();
  }, [state.sent]);

  // Na een antwoord met fouten: het eerste foute veld in focus, zodat een schermlezer de melding voorleest.
  useEffect(() => {
    const first = fieldOrder.find((field) => state.fieldErrors?.[field]);
    if (first) document.getElementById(fieldIds[first])?.focus();
  }, [state.fieldErrors]);

  if (state.sent) {
    return (
      <p ref={thanks} tabIndex={-1} role="status" className="form-message max-w-measure text-lede outline-none">
        Bedankt voor je bericht. Ik neem zo snel mogelijk contact met je op.
      </p>
    );
  }

  const errors = state.fieldErrors ?? {};

  return (
    <form
      action={formAction}
      // React leegt een formulier na elke actie, ook na een fout; zo blijft de invoer staan.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => formAction(data));
      }}
      noValidate
      className="grid max-w-xl gap-6"
    >
      <p className="text-small text-ink-soft">Velden met een * zijn verplicht.</p>
      <Field id={fieldIds.name} name="name" label="Naam" autoComplete="name" required error={errors.name} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id={fieldIds.email}
          name="email"
          label="E-mailadres"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          error={errors.email}
        />
        <Field
          id={fieldIds.phone}
          name="phone"
          label="Telefoonnummer"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          error={errors.phone}
        />
      </div>
      <Field id={fieldIds.message} name="message" label="Je vraag of bericht" multiline required error={errors.message} />

      {/* Verborgen voor mensen; alleen bots vullen dit in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedAt} type="hidden" name="startedAt" defaultValue="0" />

      {state.error && (
        <p role="alert" className="form-message text-alert">
          {state.error}
        </p>
      )}
      <div>
        <button type="submit" disabled={pending} className={`${actionClass("primary")} disabled:opacity-60`}>
          {pending ? "Bezig met versturen…" : "Verstuur je bericht"}
        </button>
      </div>
    </form>
  );
}

const fieldOrder: ContactField[] = ["name", "email", "phone", "message"];
const fieldIds: Record<ContactField, string> = {
  name: "contact-naam",
  email: "contact-email",
  phone: "contact-telefoon",
  message: "contact-bericht",
};

function Field({
  id,
  name,
  label,
  error,
  multiline = false,
  required = false,
  ...input
}: {
  id: string;
  name: ContactField;
  label: string;
  error?: string;
  multiline?: boolean;
  /** Verplicht: een gouden sterretje bij het label, en aria-required voor schermlezers. */
  required?: boolean;
} & Pick<React.InputHTMLAttributes<HTMLInputElement>, "type" | "inputMode" | "autoComplete">) {
  const described = error ? `${id}-fout` : undefined;
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-bronze">
            *
          </span>
        )}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={5}
          maxLength={2000}
          aria-invalid={!!error}
          aria-describedby={described}
          aria-required={required}
          className="field-input"
        />
      ) : (
        <input
          id={id}
          name={name}
          aria-invalid={!!error}
          aria-describedby={described}
          aria-required={required}
          className="field-input"
          {...input}
        />
      )}
      {error && (
        <p id={described} className="mt-2 text-small text-alert">
          Let op: {error}
        </p>
      )}
    </div>
  );
}
