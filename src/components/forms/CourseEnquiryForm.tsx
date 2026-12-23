"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { ContactIdentityFields } from "@/components/forms/ContactFields";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { useEnquiry } from "@/components/forms/useEnquiry";
import { ConsentField, HoneypotField, TextAreaField } from "@/components/ui/Field";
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
        <ContactIdentityFields prefix="ce_" register={register} errors={errors} />
      </div>
      <TextAreaField id="ce_notes" label="Your background or questions" optional error={errors.background_notes} registration={register("background_notes")} />
      <ConsentField id="ce_consent" error={errors.privacy_consent} registration={register("privacy_consent")} />
    </EnquiryForm>
  );
}
