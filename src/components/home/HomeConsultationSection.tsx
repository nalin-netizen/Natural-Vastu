"use client";

import { useState } from "react";
import Image from "next/image";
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
import { formatPhoneHref } from "@/lib/utils";
import { consultationCreateSchema } from "@/lib/validation/schemas";

type FormValues = z.infer<typeof consultationCreateSchema>;

export function HomeConsultationSection({ services }: { services: string[] }) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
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
        `Consultation Enquiry (${ref}) — ${values.property_type}`,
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
      className="border-t border-[#D9DEDA] bg-[#F7F6F2] py-16 lg:py-24"
    >
      <div className="nv-container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Architectural Framing */}
          <div className="lg:col-span-5">
            <h2 className="nv-editorial-h2 text-[#1D211F]">
              Let&apos;s understand your space.
            </h2>
            <p className="nv-prose mt-4">
              Share your property type, city, and requirements. Appointments are
              scheduled personally after reviewing your details.
            </p>

            <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden bg-[#E8E5DE]">
              <Image
                src="/images/service-dosh-nivaran.jpg"
                alt="Natural sandstone and warm timber joinery interior detail"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 92vw, 38vw"
              />
            </div>

            <div className="mt-6 border-t border-[#D9DEDA] pt-4 text-[13.5px] text-[#626A65]">
              <p>
                Direct desk:{" "}
                <a
                  href={formatPhoneHref(WEBSITE_SETTINGS.phone_primary)}
                  className="font-medium text-[#1D211F] hover:text-[#125D60]"
                >
                  {WEBSITE_SETTINGS.phone_primary}
                </a>{" "}
                ·{" "}
                <a
                  href={`mailto:${WEBSITE_SETTINGS.email_official}`}
                  className="font-medium text-[#1D211F] hover:text-[#125D60]"
                >
                  {WEBSITE_SETTINGS.email_official}
                </a>
              </p>
              <p className="mt-1.5">
                Have a floor plan PDF ready?{" "}
                <Link
                  href="/book-consultation"
                  className="font-medium text-[#125D60] underline underline-offset-4"
                >
                  Use full floor-plan booking page
                </Link>
              </p>
            </div>
          </div>

          {/* Right Clean Architectural Form */}
          <div className="border-t border-b border-[#D9DEDA] bg-white p-6 sm:p-8 lg:col-span-7 lg:border lg:p-10">
            {referenceCode ? (
              <div>
                <CheckCircle2
                  className="h-7 w-7 text-[#125D60]"
                  aria-hidden="true"
                />
                <h3 className="nv-h3 mt-4 text-[#1D211F]">
                  Consultation summary prepared
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#626A65]">
                  Your reference number is{" "}
                  <strong className="text-[#125D60]">{referenceCode}</strong>. Send it
                  directly through your email client or reach our Kanpur desk by
                  phone. Appointment timing is confirmed only after direct
                  discussion.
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
                    className="px-3 py-2 text-[13.5px] font-medium text-[#626A65] hover:text-[#1D211F]"
                  >
                    Start new enquiry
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
                    className="rounded-[2px] border border-red-300 bg-red-50 px-4 py-3 text-[13.5px] text-red-800"
                  >
                    {serverError}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hc_name"
                      className="block text-[13.5px] font-medium text-[#1D211F]"
                    >
                      Full name <span className="text-[#125D60]">*</span>
                    </label>
                    <input
                      id="hc_name"
                      type="text"
                      className="mt-1.5 w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[15px] text-[#1D211F] focus:border-[#125D60] focus:outline-none"
                      {...register("full_name")}
                    />
                    {errors.full_name && (
                      <p className="mt-1 text-[12.5px] text-red-700">
                        {errors.full_name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="hc_phone"
                      className="block text-[13.5px] font-medium text-[#1D211F]"
                    >
                      Phone number <span className="text-[#125D60]">*</span>
                    </label>
                    <input
                      id="hc_phone"
                      type="tel"
                      className="mt-1.5 w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[15px] text-[#1D211F] focus:border-[#125D60] focus:outline-none"
                      {...register("mobile_number")}
                    />
                    {errors.mobile_number && (
                      <p className="mt-1 text-[12.5px] text-red-700">
                        {errors.mobile_number.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hc_email"
                      className="block text-[13.5px] font-medium text-[#1D211F]"
                    >
                      Email address
                    </label>
                    <input
                      id="hc_email"
                      type="email"
                      className="mt-1.5 w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[15px] text-[#1D211F] focus:border-[#125D60] focus:outline-none"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12.5px] text-red-700">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="hc_city"
                      className="block text-[13.5px] font-medium text-[#1D211F]"
                    >
                      City <span className="text-[#125D60]">*</span>
                    </label>
                    <input
                      id="hc_city"
                      type="text"
                      placeholder="Kanpur, Lucknow, Delhi..."
                      className="mt-1.5 w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[15px] text-[#1D211F] focus:border-[#125D60] focus:outline-none"
                      {...register("city")}
                    />
                    {errors.city && (
                      <p className="mt-1 text-[12.5px] text-red-700">
                        {errors.city.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hc_property"
                      className="block text-[13.5px] font-medium text-[#1D211F]"
                    >
                      Property type <span className="text-[#125D60]">*</span>
                    </label>
                    <select
                      id="hc_property"
                      className="mt-1.5 w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[15px] text-[#1D211F] focus:border-[#125D60] focus:outline-none"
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
                      className="block text-[13.5px] font-medium text-[#1D211F]"
                    >
                      Required service <span className="text-[#125D60]">*</span>
                    </label>
                    <select
                      id="hc_service"
                      className="mt-1.5 w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[15px] text-[#1D211F] focus:border-[#125D60] focus:outline-none"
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
                </div>

                <div>
                  <label
                    htmlFor="hc_message"
                    className="block text-[13.5px] font-medium text-[#1D211F]"
                  >
                    Message <span className="text-[#125D60]">*</span>
                  </label>
                  <textarea
                    id="hc_message"
                    rows={3}
                    placeholder="Share property status (under construction / ready), approximate size, and requirements."
                    className="mt-1.5 w-full rounded-[2px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[15px] text-[#1D211F] focus:border-[#125D60] focus:outline-none"
                    {...register("description")}
                  />
                  {errors.description && (
                    <p className="mt-1 text-[12.5px] text-red-700">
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
                  className="nv-btn-primary w-full sm:w-auto"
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
                      <span>Send Consultation Enquiry</span>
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
