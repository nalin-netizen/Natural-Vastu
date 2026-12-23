import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/lib/utils";

interface FieldProps {
  id: string;
  label: string;
  optional?: boolean;
  error?: FieldError;
  registration: UseFormRegisterReturn;
  className?: string;
}

const control =
  "mt-2 block w-full rounded-base border border-field bg-white px-4 text-base transition-colors focus:border-teal focus:outline-2 focus:outline-offset-0 focus:outline-teal aria-invalid:border-error";

function Field({
  id,
  label,
  optional,
  error,
  className,
  children,
}: Omit<FieldProps, "registration"> & { children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      <FieldMessage id={id} error={error} />
    </div>
  );
}

function FieldMessage({ id, error }: { id: string; error?: FieldError }) {
  if (!error?.message) return null;
  return (
    <p id={`${id}-error`} className="type-caption mt-2 text-error">
      {error.message}
    </p>
  );
}

const describe = ({ id, error, optional }: { id: string; error?: FieldError; optional?: boolean }) => ({
  id,
  "aria-required": !optional,
  "aria-invalid": Boolean(error),
  "aria-describedby": error ? `${id}-error` : undefined,
});

export function TextField({
  registration,
  type = "text",
  autoComplete,
  min,
  max,
  ...field
}: FieldProps & {
  type?: "text" | "tel" | "email" | "date" | "number";
  autoComplete?: string;
  min?: number | string;
  max?: number;
}) {
  return (
    <Field {...field}>
      <input
        type={type}
        autoComplete={autoComplete}
        min={min}
        max={max}
        className={cn(control, "h-12")}
        {...describe(field)}
        {...registration}
      />
    </Field>
  );
}

export function SelectField({
  registration,
  options,
  ...field
}: FieldProps & { options: readonly (string | { value: string; label: string })[] }) {
  return (
    <Field {...field}>
      <div className="relative">
      <select
        className={cn(control, "h-12 appearance-none pr-11")}
        {...describe(field)}
        {...registration}
      >
        {options.map((option) => {
          const { value, label } =
            typeof option === "string" ? { value: option, label: option } : option;
          return (
            <option key={value} value={value}>
              {label}
            </option>
          );
        })}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-3.5 right-4 size-5 stroke-[1.75] text-muted"
        aria-hidden="true"
      />
      </div>
    </Field>
  );
}

export function TextAreaField({
  registration,
  placeholder,
  ...field
}: FieldProps & { placeholder?: string }) {
  return (
    <Field {...field}>
      <textarea
        rows={5}
        placeholder={placeholder}
        className={cn(control, "py-3 placeholder:text-muted")}
        {...describe(field)}
        {...registration}
      />
    </Field>
  );
}

export function ConsentField({
  id,
  error,
  registration,
}: Pick<FieldProps, "id" | "error" | "registration">) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          className="size-6 shrink-0 accent-teal"
          {...describe({ id, error })}
          {...registration}
        />
        <label htmlFor={id} className="pt-0.5 text-sm text-muted">
          I agree to Natural Vastu using these details to respond to my enquiry, as set out in the{" "}
          <Link href="/privacy-policy" className="font-semibold text-teal underline underline-offset-4">
            privacy policy
          </Link>
          .
        </label>
      </div>
      <FieldMessage id={id} error={error} />
    </div>
  );
}

/** Groups related fields under a visible legend. */
export function FieldGroup({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="type-item mb-4">{legend}</legend>
      <div className="grid gap-6 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

/** Hidden from people and assistive technology; only bots fill it in. */
export function HoneypotField({ registration }: { registration: UseFormRegisterReturn }) {
  return (
    <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...registration} />
  );
}
