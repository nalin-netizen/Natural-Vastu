"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { WEBSITE_SETTINGS } from "@/data/static-site";
import {
  buildEnquiryMailto,
  dispatchStaticEnquiry,
  generateStaticReferenceCode,
} from "@/lib/static-enquiry";
import { formatPhoneHref } from "@/lib/utils";
import { courseEnquiryCreateSchema } from "@/lib/validation/schemas";
import type { z } from "zod";

type FormValues = z.infer<typeof courseEnquiryCreateSchema>;

export function CourseEnquiryForm({
  courseId,
  courseTitle,
}: {
  courseId: string;
  courseTitle: string;
}) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(courseEnquiryCreateSchema),
    defaultValues: {
      course_id: courseId,
      course_title: courseTitle,
      website_hp: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setServerError(null);
    if (values.website_hp) {
      setReferenceCode("NVL-SUBMITTED");
      return;
    }

    const ref = generateStaticReferenceCode("NVL");
    const result = await dispatchStaticEnquiry({
      type: "course",
      reference_code: ref,
      course_id: courseId,
      course_title: courseTitle,
      full_name: values.full_name,
      mobile_number: values.mobile_number,
      email: values.email || "",
      city: values.city || "",
      background_notes: values.background_notes || "",
    });

    if (!result.ok) {
      setServerError(result.error || "Unable to submit course enquiry.");
      return;
    }

    setMailtoHref(
      buildEnquiryMailto(`Course Enquiry (${ref}) — ${courseTitle}`, [
        `Reference Code: ${ref}`,
        `Course: ${courseTitle}`,
        `Full Name: ${values.full_name}`,
        `Mobile: ${values.mobile_number}`,
        values.email ? `Email: ${values.email}` : "",
        values.city ? `City: ${values.city}` : "",
        values.background_notes ? `\nBackground / Questions:\n${values.background_notes}` : "",
      ])
    );
    setReferenceCode(ref);
    reset({ course_id: courseId, course_title: courseTitle });
  };

  if (referenceCode) {
    return (
      <div className="rounded-[2px] border border-[#125D60] bg-[#F7F6F2] p-6">
        <CheckCircle2 className="h-6 w-6 text-[#125D60]" aria-hidden="true" />
        <h3 className="mt-3 text-[19px] font-semibold text-[#1D211F]">
          Course Enquiry Ready
        </h3>
        <p className="mt-2 text-[14.5px] text-[#626A65]">
          Reference: <strong className="text-[#125D60]">{referenceCode}</strong>. Send via
          your email app or call us for upcoming mentorship schedules.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {mailtoHref && (
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#125D60] px-3.5 py-2 text-[13px] font-medium text-white hover:bg-[#173C3B]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Email Enquiry
            </a>
          )}
          <a
            href={formatPhoneHref(WEBSITE_SETTINGS.phone_primary)}
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#1D211F] px-3.5 py-2 text-[13px] font-medium text-[#1D211F]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            Call Desk
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 rounded-[2px] border border-[#D9DEDA] bg-[#F6F5F1] p-6"
    >
      <input type="hidden" {...register("course_id")} />
      <input type="hidden" {...register("course_title")} />
      <input type="text" tabIndex={-1} className="hidden" {...register("website_hp")} />

      <h3 className="nv-h4 text-[#1D211F]">Course Enquiry</h3>
      <p className="text-[14px] text-[#626A65]">
        Enquire to receive confirmed mentorship schedules, syllabus details, and
        enrollment guidance.
      </p>

      {serverError && (
        <div role="alert" className="rounded-[2px] border border-red-300 bg-red-50 px-3 py-2 text-[13.5px] text-red-800">
          {serverError}
        </div>
      )}

      <div>
        <label htmlFor="ce_name" className="block text-[13.5px] font-semibold text-[#1D211F]">
          Full Name *
        </label>
        <input
          id="ce_name"
          type="text"
          className="mt-1.5 w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[14.5px]"
          {...register("full_name")}
        />
        {errors.full_name && <p className="mt-1 text-[12.5px] text-red-700">{errors.full_name.message}</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ce_phone" className="block text-[13.5px] font-semibold text-[#1D211F]">
            Mobile Number *
          </label>
          <input
            id="ce_phone"
            type="tel"
            className="mt-1.5 w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[14.5px]"
            {...register("mobile_number")}
          />
          {errors.mobile_number && <p className="mt-1 text-[12.5px] text-red-700">{errors.mobile_number.message}</p>}
        </div>
        <div>
          <label htmlFor="ce_city" className="block text-[13.5px] font-semibold text-[#1D211F]">
            City *
          </label>
          <input
            id="ce_city"
            type="text"
            className="mt-1.5 w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[14.5px]"
            {...register("city")}
          />
          {errors.city && <p className="mt-1 text-[12.5px] text-red-700">{errors.city.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="ce_email" className="block text-[13.5px] font-semibold text-[#1D211F]">
          Email (Optional)
        </label>
        <input
          id="ce_email"
          type="email"
          className="mt-1.5 w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[14.5px]"
          {...register("email")}
        />
      </div>

      <div>
        <label htmlFor="ce_notes" className="block text-[13.5px] font-semibold text-[#1D211F]">
          Learning Background / Questions (Optional)
        </label>
        <textarea
          id="ce_notes"
          rows={3}
          className="mt-1.5 w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[14.5px]"
          {...register("background_notes")}
        />
      </div>

      <label className="flex items-start gap-2.5 text-[13px] text-[#626A65]">
        <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#125D60]" {...register("privacy_consent")} />
        <span>
          I accept the{" "}
          <Link href="/privacy-policy" className="font-semibold text-[#125D60] underline">
            Privacy Policy
          </Link>{" "}
          to submit this enquiry.
        </span>
      </label>
      {errors.privacy_consent && (
        <p className="text-[12.5px] text-red-700">{errors.privacy_consent.message}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#125D60] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#173C3B] disabled:opacity-60"
      >
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}
        <span>{isSubmitting ? "Submitting..." : "Submit Course Enquiry"}</span>
      </button>
    </form>
  );
}
