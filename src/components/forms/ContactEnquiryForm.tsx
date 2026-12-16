"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, LoaderCircle, Mail, Phone } from "lucide-react";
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

const inputClass =
  "mt-1.5 h-12 w-full rounded-[3px] border border-[#D9DEDA] bg-white px-4 text-[15px] text-[#202422] transition-colors duration-160 focus:border-[#125D60] focus:outline-none";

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
      buildEnquiryMailto(`${values.subject} (${ref}) | ${values.full_name}`, [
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
      <div className="border border-[#125D60] bg-[#F8F7F4] p-8">
        <CheckCircle2 className="h-7 w-7 text-[#125D60]" aria-hidden="true" />
        <h3 className="nv-h3 mt-3 text-[#202422]">Enquiry Summary Ready</h3>
        <p className="mt-2 text-[15.5px] text-[#626A65]">
          Reference:{" "}
          <strong className="text-[#125D60]">{referenceCode}</strong>. Send this message
          directly via your email client or reach us by phone.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {mailtoHref && (
            <a href={mailtoHref} className="nv-btn-primary">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send via Email App</span>
            </a>
          )}
          <a
            href={formatPhoneHref(WEBSITE_SETTINGS.phone_primary)}
            className="nv-btn-secondary"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call {WEBSITE_SETTINGS.phone_primary}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 border border-[#D9DEDA] bg-white p-6 sm:p-8"
    >
      <input type="text" tabIndex={-1} aria-hidden="true" className="hidden" {...register("website_hp")} />

      <h2 className="nv-h3 text-[#202422]">Send Us a Message</h2>

      {serverError && (
        <div role="alert" className="border border-red-300 bg-red-50 px-4 py-3 text-[14px] text-red-800">
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf_name" className="block text-[14px] font-semibold text-[#202422]">
            Full Name <span className="text-[#125D60]">*</span>
          </label>
          <input
            id="cf_name"
            type="text"
            aria-invalid={Boolean(errors.full_name)}
            className={inputClass}
            {...register("full_name")}
          />
          {errors.full_name && <p className="mt-1 text-[13px] text-red-700">{errors.full_name.message}</p>}
        </div>
        <div>
          <label htmlFor="cf_phone" className="block text-[14px] font-semibold text-[#202422]">
            Mobile Number <span className="text-[#125D60]">*</span>
          </label>
          <input
            id="cf_phone"
            type="tel"
            aria-invalid={Boolean(errors.mobile_number)}
            className={inputClass}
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
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
            {...register("email")}
          />
          {errors.email && <p className="mt-1 text-[13px] text-red-700">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="cf_city" className="block text-[14px] font-semibold text-[#202422]">
            City <span className="text-[#125D60]">*</span>
          </label>
          <input
            id="cf_city"
            type="text"
            aria-invalid={Boolean(errors.city)}
            className={inputClass}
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
          className={inputClass}
          {...register("subject")}
        />
      </div>

      <div>
        <label htmlFor="cf_message" className="block text-[14px] font-semibold text-[#202422]">
          Message <span className="text-[#125D60]">*</span>
        </label>
        <textarea
          id="cf_message"
          rows={4}
          aria-invalid={Boolean(errors.message)}
          className="mt-1.5 min-h-[132px] w-full rounded-[3px] border border-[#D9DEDA] bg-white px-4 py-3 text-[15px] text-[#202422] transition-colors duration-160 focus:border-[#125D60] focus:outline-none"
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
        className="nv-btn-primary w-full sm:w-auto sm:min-w-[180px]"
      >
        {isSubmitting ? (
          <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
