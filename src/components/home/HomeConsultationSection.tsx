"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, LoaderCircle, Mail, Phone } from "lucide-react";
import type { z } from "zod";
import { WEBSITE_SETTINGS } from "@/data/static-site";
import {
  buildEnquiryMailto,
  dispatchStaticEnquiry,
  generateStaticReferenceCode,
} from "@/lib/static-enquiry";
import { cn, formatPhoneHref } from "@/lib/utils";
import { consultationCreateSchema } from "@/lib/validation/schemas";

type FormValues = z.infer<typeof consultationCreateSchema>;

const PROPERTY_OPTIONS = [
  "Residential",
  "Commercial",
  "Industrial",
  "Plot & Property",
] as const;

const inputClass =
  "mt-1.5 h-12 w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 text-[15px] text-[#202422] transition-colors duration-160 focus:border-[#125D60] focus:outline-none";

/**
 * V12 Section 22 — Interactive Deep-Teal Consultation Section:
 * "Let's understand your space."
 * Preserves dispatchStaticEnquiry, mailto fallback, and Zod validation.
 */
export function HomeConsultationSection({ services }: { services: string[] }) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(consultationCreateSchema),
    defaultValues: {
      property_type: "Residential",
      required_service: services[0] || "Vastu Visit",
      preferred_mode: "",
      website_hp: "",
      source_page: "/",
    },
  });

  const activeProperty = watch("property_type");

  const onSubmit = async (values: FormValues) => {
    setServerError(null);
    if (values.website_hp) {
      setReferenceCode("NV-SUBMITTED");
      return;
    }

    const ref = generateStaticReferenceCode("NV");
    const result = await dispatchStaticEnquiry({
      type: "consultation",
      reference_code: ref,
      full_name: values.full_name,
      mobile_number: values.mobile_number,
      email: values.email || "",
      city: values.city,
      property_type: values.property_type,
      required_service: values.required_service,
      description: values.description,
      source_page: "/",
    });

    if (!result.ok) {
      setServerError(
        result.error || "Unable to prepare enquiry right now. Please try again."
      );
      return;
    }

    setMailtoHref(
      buildEnquiryMailto(
        `Consultation Enquiry (${ref}) | ${values.property_type}`,
        [
          `Reference Code: ${ref}`,
          `Full Name: ${values.full_name}`,
          `Phone: ${values.mobile_number}`,
          values.email ? `Email: ${values.email}` : "",
          `City: ${values.city}`,
          `Property Type: ${values.property_type}`,
          `Required Service: ${values.required_service}`,
          "",
          "Message:",
          values.description,
        ]
      )
    );
    setReferenceCode(ref);
    reset();
  };

  return (
    <section
      id="consultation-enquiry"
      className="border-t border-white/18 bg-[#173C3B] py-16 text-white lg:py-24"
    >
      <div className="nv-container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-[12px] font-medium tracking-[0.1em] text-[#A9D5D6] uppercase">
              Consultation
            </p>
            <h2 className="nv-h2 mt-2 text-white">
              Let&apos;s understand your space.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-[#D7E4E1]">
              Select your property context, required service, and contact details.
              Consultation schedules are coordinated personally after reviewing your
              layout and requirements.
            </p>

            <div className="mt-8 space-y-2.5 border-t border-white/18 pt-6 text-[14px] text-[#C9D6D2]">
              <p>
                Direct telephone:{" "}
                <a
                  href={formatPhoneHref(WEBSITE_SETTINGS.phone_primary)}
                  className="font-medium text-white underline-offset-4 hover:underline"
                >
                  {WEBSITE_SETTINGS.phone_primary}
                </a>
              </p>
              <p>
                Official email:{" "}
                <a
                  href={`mailto:${WEBSITE_SETTINGS.email_official}`}
                  className="font-medium text-white underline-offset-4 hover:underline"
                >
                  {WEBSITE_SETTINGS.email_official}
                </a>
              </p>
              <p className="pt-2">
                Uploading a floor plan?{" "}
                <Link
                  href="/book-consultation"
                  className="font-medium text-[#A9D5D6] underline underline-offset-4 hover:text-white"
                >
                  Open full consultation form
                </Link>
              </p>
            </div>
          </div>

          <div className="border border-[#D9DEDA] bg-[#F8F7F4] p-6 text-[#202422] sm:p-8 lg:col-span-7 lg:p-10">
            {referenceCode ? (
              <div className="nv-fade-swap">
                <CheckCircle2
                  className="h-7 w-7 text-[#125D60]"
                  aria-hidden="true"
                />
                <h3 className="nv-h3 mt-4 text-[#202422]">
                  Consultation summary prepared
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#626A65]">
                  Your reference number is{" "}
                  <strong className="text-[#125D60]">{referenceCode}</strong>. Send it
                  directly via your email client or reach our Kanpur desk by phone.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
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
                  <button
                    type="button"
                    onClick={() => {
                      setReferenceCode(null);
                      setMailtoHref(null);
                    }}
                    className="px-3 py-2 text-[13.5px] font-medium text-[#626A65] transition-colors duration-160 hover:text-[#202422]"
                  >
                    Submit another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
              >
                <input
                  type="text"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="hidden"
                  {...register("website_hp")}
                />

                {serverError && (
                  <div
                    role="alert"
                    className="border border-red-300 bg-red-50 px-4 py-3 text-[13.5px] text-red-800"
                  >
                    {serverError}
                  </div>
                )}

                {/* Interactive Property Type Chips */}
                <div>
                  <span className="block text-[13.5px] font-medium text-[#202422]">
                    Property Type <span className="text-[#125D60]">*</span>
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Property Type"
                    className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"
                  >
                    {PROPERTY_OPTIONS.map((option) => {
                      const selected = activeProperty === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() =>
                            setValue("property_type", option, { shouldValidate: true })
                          }
                          className={cn(
                            "flex min-h-[44px] items-center justify-center rounded-[2px] border px-3 text-[13px] font-medium transition-colors duration-160 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]",
                            selected
                              ? "border-[#125D60] bg-[#125D60] text-white"
                              : "border-[#D9DEDA] bg-white text-[#202422] hover:border-[#125D60]"
                          )}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  <select
                    aria-hidden="true"
                    tabIndex={-1}
                    className="sr-only"
                    {...register("property_type")}
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Plot & Property">Plot &amp; Property</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hc_service"
                    className="block text-[13.5px] font-medium text-[#202422]"
                  >
                    Required Service <span className="text-[#125D60]">*</span>
                  </label>
                  <select
                    id="hc_service"
                    className={inputClass}
                    {...register("required_service")}
                  >
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                    <option value="General Vastu Consultation">
                      General Vastu Consultation
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hc_name"
                      className="block text-[13.5px] font-medium text-[#202422]"
                    >
                      Full Name <span className="text-[#125D60]">*</span>
                    </label>
                    <input
                      id="hc_name"
                      type="text"
                      aria-invalid={Boolean(errors.full_name)}
                      aria-describedby={errors.full_name ? "hc_name_err" : undefined}
                      className={inputClass}
                      {...register("full_name")}
                    />
                    {errors.full_name && (
                      <p id="hc_name_err" className="mt-1 text-[12.5px] text-red-700">
                        {errors.full_name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="hc_phone"
                      className="block text-[13.5px] font-medium text-[#202422]"
                    >
                      Phone <span className="text-[#125D60]">*</span>
                    </label>
                    <input
                      id="hc_phone"
                      type="tel"
                      aria-invalid={Boolean(errors.mobile_number)}
                      aria-describedby={errors.mobile_number ? "hc_phone_err" : undefined}
                      className={inputClass}
                      {...register("mobile_number")}
                    />
                    {errors.mobile_number && (
                      <p id="hc_phone_err" className="mt-1 text-[12.5px] text-red-700">
                        {errors.mobile_number.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hc_email"
                      className="block text-[13.5px] font-medium text-[#202422]"
                    >
                      Email
                    </label>
                    <input
                      id="hc_email"
                      type="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "hc_email_err" : undefined}
                      className={inputClass}
                      {...register("email")}
                    />
                    {errors.email && (
                      <p id="hc_email_err" className="mt-1 text-[12.5px] text-red-700">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="hc_city"
                      className="block text-[13.5px] font-medium text-[#202422]"
                    >
                      City <span className="text-[#125D60]">*</span>
                    </label>
                    <input
                      id="hc_city"
                      type="text"
                      placeholder="Kanpur, Lucknow, Delhi"
                      aria-invalid={Boolean(errors.city)}
                      aria-describedby={errors.city ? "hc_city_err" : undefined}
                      className={inputClass}
                      {...register("city")}
                    />
                    {errors.city && (
                      <p id="hc_city_err" className="mt-1 text-[12.5px] text-red-700">
                        {errors.city.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hc_message"
                    className="block text-[13.5px] font-medium text-[#202422]"
                  >
                    Message <span className="text-[#125D60]">*</span>
                  </label>
                  <textarea
                    id="hc_message"
                    rows={4}
                    placeholder="Share property status (under construction / ready), approximate size, and requirements."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? "hc_message_err" : undefined}
                    className="mt-1.5 min-h-[124px] w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 py-3 text-[15px] text-[#202422] transition-colors duration-160 focus:border-[#125D60] focus:outline-none"
                    {...register("description")}
                  />
                  {errors.description && (
                    <p id="hc_message_err" className="mt-1 text-[12.5px] text-red-700">
                      {errors.description.message}
                    </p>
                  )}
                </div>

                <label className="flex items-start gap-2.5 text-[13.5px] text-[#626A65]">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 rounded-[2px] border-[#D9DEDA] accent-[#125D60]"
                    {...register("privacy_consent")}
                  />
                  <span>
                    I accept the{" "}
                    <Link
                      href="/privacy-policy"
                      className="text-[#125D60] underline underline-offset-2"
                    >
                      Privacy Policy
                    </Link>{" "}
                    for reviewing my consultation enquiry.
                  </span>
                </label>
                {errors.privacy_consent && (
                  <p className="text-[12.5px] text-red-700">
                    {errors.privacy_consent.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="nv-btn-primary w-full sm:w-auto sm:min-w-[224px]"
                >
                  {isSubmitting ? (
                    <>
                      <LoaderCircle
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Preparing enquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Book a Consultation</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
