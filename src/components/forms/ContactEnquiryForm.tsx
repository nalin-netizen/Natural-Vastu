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
import { contactFormSchema } from "@/lib/validation/schemas";
import type { z } from "zod";

type FormInput = z.input<typeof contactFormSchema>;
type FormValues = z.output<typeof contactFormSchema>;

export function ContactEnquiryForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      subject: "General Enquiry",
      website_hp: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setServerError(null);
    if (values.website_hp) {
      setReferenceCode("NVC-SUBMITTED");
      return;
    }

    const ref = generateStaticReferenceCode("NVC");
    const result = await dispatchStaticEnquiry({
      type: "contact",
      reference_code: ref,
      full_name: values.full_name,
      mobile_number: values.mobile_number,
      email: values.email || "",
      city: values.city || "",
      subject: values.subject,
      message: values.message,
    });

    if (!result.ok) {
      setServerError(result.error || "Unable to send message.");
      return;
    }

    setMailtoHref(
      buildEnquiryMailto(`${values.subject} (${ref}) — ${values.full_name}`, [
        `Reference Code: ${ref}`,
        `Full Name: ${values.full_name}`,
        `Mobile: ${values.mobile_number}`,
        values.email ? `Email: ${values.email}` : "",
        values.city ? `City: ${values.city}` : "",
        "",
        "Message:",
        values.message,
      ])
    );
    setReferenceCode(ref);
    reset({ subject: "General Enquiry" });
  };

  if (referenceCode) {
    return (
      <div className="rounded-[4px] border border-[#125D60] bg-[#F8F7F4] p-8">
        <CheckCircle2 className="h-7 w-7 text-[#125D60]" aria-hidden="true" />
        <h3 className="nv-h3 mt-3 text-[#202422]">Enquiry Summary Ready</h3>
        <p className="mt-2 text-[15.5px] text-[#626A65]">
          Reference:{" "}
          <strong className="text-[#125D60]">{referenceCode}</strong>. Send this message
          directly via your email client or reach us by phone.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {mailtoHref && (
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#125D60] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[#173C3B]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Send via Email App
            </a>
          )}
          <a
            href={formatPhoneHref(WEBSITE_SETTINGS.phone_primary)}
            className="inline-flex items-center gap-2 rounded-[4px] border border-[#202422] px-4 py-2 text-[13.5px] font-medium text-[#202422] hover:bg-[#202422] hover:text-white"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {WEBSITE_SETTINGS.phone_primary}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-[4px] border border-[#D9DEDA] bg-white p-6 sm:p-8"
    >
      <input type="text" tabIndex={-1} className="hidden" {...register("website_hp")} />

      <h2 className="nv-h3 text-[#202422]">Send Us a Message</h2>

      {serverError && (
        <div role="alert" className="rounded-[4px] border border-red-300 bg-red-50 px-4 py-3 text-[14px] text-red-800">
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf_name" className="block text-[14px] font-semibold text-[#202422]">
            Full Name *
          </label>
          <input
            id="cf_name"
            type="text"
            className="mt-1.5 w-full rounded-[4px] border border-[#D9DEDA] px-4 py-3 text-[15px]"
            {...register("full_name")}
          />
          {errors.full_name && <p className="mt-1 text-[13px] text-red-700">{errors.full_name.message}</p>}
        </div>
        <div>
          <label htmlFor="cf_phone" className="block text-[14px] font-semibold text-[#202422]">
            Mobile Number *
          </label>
          <input
            id="cf_phone"
            type="tel"
            className="mt-1.5 w-full rounded-[4px] border border-[#D9DEDA] px-4 py-3 text-[15px]"
            {...register("mobile_number")}
          />
          {errors.mobile_number && <p className="mt-1 text-[13px] text-red-700">{errors.mobile_number.message}</p>}
        </div>
        <div>
          <label htmlFor="cf_email" className="block text-[14px] font-semibold text-[#202422]">
            Email (Optional)
          </label>
          <input
            id="cf_email"
            type="email"
            className="mt-1.5 w-full rounded-[4px] border border-[#D9DEDA] px-4 py-3 text-[15px]"
            {...register("email")}
          />
        </div>
        <div>
          <label htmlFor="cf_city" className="block text-[14px] font-semibold text-[#202422]">
            City *
          </label>
          <input
            id="cf_city"
            type="text"
            className="mt-1.5 w-full rounded-[4px] border border-[#D9DEDA] px-4 py-3 text-[15px]"
            {...register("city")}
          />
          {errors.city && <p className="mt-1 text-[13px] text-red-700">{errors.city.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="cf_subject" className="block text-[14px] font-semibold text-[#202422]">
          Subject
        </label>
        <input
          id="cf_subject"
          type="text"
          className="mt-1.5 w-full rounded-[4px] border border-[#D9DEDA] px-4 py-3 text-[15px]"
          {...register("subject")}
        />
      </div>

      <div>
        <label htmlFor="cf_message" className="block text-[14px] font-semibold text-[#202422]">
          Message *
        </label>
        <textarea
          id="cf_message"
          rows={4}
          className="mt-1.5 w-full rounded-[4px] border border-[#D9DEDA] px-4 py-3 text-[15px]"
          {...register("message")}
        />
        {errors.message && <p className="mt-1 text-[13px] text-red-700">{errors.message.message}</p>}
      </div>

      <label className="flex items-start gap-2.5 text-[13.5px] text-[#626A65]">
        <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#125D60]" {...register("privacy_consent")} />
        <span>
          I agree to the{" "}
          <Link href="/privacy-policy" className="font-semibold text-[#125D60] underline">
            Privacy Policy
          </Link>{" "}
          for handling this enquiry.
        </span>
      </label>
      {errors.privacy_consent && (
        <p className="text-[13px] text-red-700">{errors.privacy_consent.message}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center gap-2 rounded-[4px] bg-[#125D60] px-7 py-3 text-[14.5px] font-medium text-white hover:bg-[#173C3B] disabled:opacity-60"
      >
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}
        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
