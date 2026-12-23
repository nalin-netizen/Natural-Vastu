"use client";

import type { FieldError, FieldErrors, FieldValues, Path, UseFormRegister } from "react-hook-form";
import { TextField } from "@/components/ui/Field";

type IdentityValues = FieldValues & {
  full_name: string;
  mobile_number: string;
  email?: string;
  city: string;
};

/**
 * Shared 4-field contact identity block reused across consultation, contact,
 * product and course enquiry forms while preserving per-form field IDs.
 */
export function ContactIdentityFields<T extends IdentityValues>({
  prefix = "",
  register,
  errors,
}: {
  prefix?: string;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
}) {
  return (
    <>
      <TextField
        id={`${prefix}full_name`}
        label="Full name"
        autoComplete="name"
        error={errors.full_name as FieldError | undefined}
        registration={register("full_name" as Path<T>)}
      />
      <TextField
        id={`${prefix}mobile_number`}
        label="Mobile number"
        type="tel"
        autoComplete="tel"
        error={errors.mobile_number as FieldError | undefined}
        registration={register("mobile_number" as Path<T>)}
      />
      <TextField
        id={`${prefix}email`}
        label="Email"
        type="email"
        autoComplete="email"
        optional
        error={errors.email as FieldError | undefined}
        registration={register("email" as Path<T>)}
      />
      <TextField
        id={`${prefix}city`}
        label="City"
        autoComplete="address-level2"
        error={errors.city as FieldError | undefined}
        registration={register("city" as Path<T>)}
      />
    </>
  );
}
