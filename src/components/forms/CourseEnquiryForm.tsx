"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { useEnquiry } from "@/components/forms/useEnquiry";
import { ConsentField, HoneypotField, TextAreaField, TextField } from "@/components/ui/Field";
import { courseEnquiryCreateSchema } from "@/lib/validation/schemas";

type Values = z.infer<typeof courseEnquiryCreateSchema>;

export function CourseEnquiryForm({
  courseId,
  courseTitle,
}: {
  courseId: string;
  courseTitle: string;
}) {
  const { error, outcome, submit, reset } = useEnquiry();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(courseEnquiryCreateSchema),
    defaultValues: { course_id: courseId, course_title: courseTitle, website_hp: "" },
  });

  const onSubmit = (values: Values) =>
    submit({
      type: "course",
      referencePrefix: "NVL",
      subject: `Course enquiry, ${courseTitle}`,
      summary: [
        ["Course", courseTitle],
        ["Name", values.full_name],
        ["Mobile", values.mobile_number],
        ["Email", values.email],
        ["City", values.city],
        ["Background", values.background_notes],
      ],
      payload: {
        course_id: courseId,
        course_title: courseTitle,
        full_name: values.full_name,
        mobile_number: values.mobile_number,
        email: values.email || "",
        city: values.city,
        background_notes: values.background_notes || "",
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
        <TextField id="ce_name" label="Full name" autoComplete="name" error={errors.full_name} registration={register("full_name")} />
        <TextField id="ce_phone" label="Mobile number" type="tel" autoComplete="tel" error={errors.mobile_number} registration={register("mobile_number")} />
        <TextField id="ce_email" label="Email" type="email" autoComplete="email" optional error={errors.email} registration={register("email")} />
        <TextField id="ce_city" label="City" autoComplete="address-level2" error={errors.city} registration={register("city")} />
      </div>
      <TextAreaField id="ce_notes" label="Your background or questions" optional error={errors.background_notes} registration={register("background_notes")} />
      <ConsentField id="ce_consent" error={errors.privacy_consent} registration={register("privacy_consent")} />
    </EnquiryForm>
  );
}
