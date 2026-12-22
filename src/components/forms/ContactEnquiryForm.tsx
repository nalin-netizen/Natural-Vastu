"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { useEnquiry } from "@/components/forms/useEnquiry";
import { ConsentField, HoneypotField, TextAreaField, TextField } from "@/components/ui/Field";
import { contactFormSchema } from "@/lib/validation/schemas";

type Input = z.input<typeof contactFormSchema>;
type Values = z.output<typeof contactFormSchema>;

export function ContactEnquiryForm() {
  const { error, outcome, submit, reset } = useEnquiry();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Input, unknown, Values>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { subject: "General Enquiry", website_hp: "" },
  });

  const onSubmit = (values: Values) =>
    submit({
      type: "contact",
      referencePrefix: "NVC",
      subject: values.subject,
      summary: [
        ["Name", values.full_name],
        ["Mobile", values.mobile_number],
        ["Email", values.email],
        ["City", values.city],
        ["Message", values.message],
      ],
      payload: {
        full_name: values.full_name,
        mobile_number: values.mobile_number,
        email: values.email || "",
        city: values.city,
        subject: values.subject,
        message: values.message,
      },
    });

  return (
    <EnquiryForm
      onSubmit={handleSubmit(onSubmit)}
      submitting={isSubmitting}
      error={error}
      outcome={outcome}
      onEdit={reset}
    >
      <HoneypotField registration={register("website_hp")} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField id="cf_name" label="Full name" autoComplete="name" error={errors.full_name} registration={register("full_name")} />
        <TextField id="cf_phone" label="Mobile number" type="tel" autoComplete="tel" error={errors.mobile_number} registration={register("mobile_number")} />
        <TextField id="cf_email" label="Email" type="email" autoComplete="email" optional error={errors.email} registration={register("email")} />
        <TextField id="cf_city" label="City" autoComplete="address-level2" error={errors.city} registration={register("city")} />
      </div>
      <TextField id="cf_subject" label="Subject" error={errors.subject} registration={register("subject")} />
      <TextAreaField id="cf_message" label="Message" error={errors.message} registration={register("message")} />
      <ConsentField id="cf_consent" error={errors.privacy_consent} registration={register("privacy_consent")} />
    </EnquiryForm>
  );
}
