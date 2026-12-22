"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, FileUp, LoaderCircle, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { WEBSITE_SETTINGS } from "@/data/static-site";
import {
  buildEnquiryMailto,
  dispatchStaticEnquiry,
  generateStaticReferenceCode,
} from "@/lib/static-enquiry";
import { formatPhoneHref } from "@/lib/utils";
import {
  consultationCreateSchema,
  MAX_ATTACHMENT_SIZE_BYTES,
} from "@/lib/validation/schemas";
import type { z } from "zod";
import { cn } from "@/lib/utils";

type ConsultationFormValues = z.infer<typeof consultationCreateSchema>;

interface ConsultationBookingFormProps {
  services: string[];
  defaultService?: string;
  defaultPropertyType?: "Residential" | "Commercial" | "Industrial" | "Plot & Property" | "Other";
}

export function ConsultationBookingForm({
  services,
  defaultService = "",
  defaultPropertyType = "Residential",
}: ConsultationBookingFormProps) {
  const searchParams = useSearchParams();
  const validPropertyTypes = [
    "Residential",
    "Commercial",
    "Industrial",
    "Plot & Property",
    "Other",
  ] as const;
  const qpProperty = searchParams.get("propertyType");
  const initialPropertyType = validPropertyTypes.includes(
    qpProperty as (typeof validPropertyTypes)[number]
  )
    ? (qpProperty as (typeof validPropertyTypes)[number])
    : defaultPropertyType;
  const initialService = searchParams.get("service") || defaultService;

  const [floorPlanFile, setFloorPlanFile] = useState<File | null>(null);
  const [propertyPhotoFiles, setPropertyPhotoFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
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
  } = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationCreateSchema),
    defaultValues: {
      property_type: initialPropertyType,
      required_service: initialService || services[0] || "Vastu Visit",
      preferred_mode: "",
      website_hp: "",
      source_page: "/book-consultation",
    },
  });

  const handleFloorPlanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0] || null;
    if (file && file.size > MAX_ATTACHMENT_SIZE_BYTES) {
      setFileError("Floor plan file must be 10 MB or smaller.");
      e.target.value = "";
      setFloorPlanFile(null);
      return;
    }
    setFloorPlanFile(file);
  };

  const handlePhotosChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const files = Array.from(e.target.files ?? []).slice(0, 4);
    for (const f of files) {
      if (f.size > MAX_ATTACHMENT_SIZE_BYTES) {
        setFileError(`File "${f.name}" exceeds the 10 MB limit.`);
        e.target.value = "";
        setPropertyPhotoFiles([]);
        return;
      }
    }
    setPropertyPhotoFiles(files);
  };

  const onSubmit = async (values: ConsultationFormValues) => {
    setServerError(null);
    setFileError(null);

    if (values.website_hp) {
      setReferenceCode("NV-SUBMITTED");
      return;
    }

    const ref = generateStaticReferenceCode("NV");
    const attachmentNames = [
      floorPlanFile ? `Floor Plan: ${floorPlanFile.name}` : "",
      propertyPhotoFiles.length
        ? `Property Photos: ${propertyPhotoFiles.map((f) => f.name).join(", ")}`
        : "",
    ]
      .filter(Boolean)
      .join(" | ");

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
      preferred_date: values.preferred_date || "",
      preferred_mode: values.preferred_mode || "",
      attachments: attachmentNames,
      source_page: values.source_page || "/book-consultation",
    });

    if (!result.ok) {
      setServerError(
        result.error || "Unable to submit your enquiry right now. Please try again."
      );
      return;
    }

    const mailto = buildEnquiryMailto(
      `Consultation Enquiry (${ref}) | ${values.property_type}`,
      [
        `Reference Code: ${ref}`,
        `Full Name: ${values.full_name}`,
        `Mobile: ${values.mobile_number}`,
        values.email ? `Email: ${values.email}` : "",
        `City: ${values.city}`,
        `Property Type: ${values.property_type}`,
        `Service Required: ${values.required_service}`,
        values.preferred_date ? `Preferred Date: ${values.preferred_date}` : "",
        values.preferred_mode ? `Preferred Mode: ${values.preferred_mode}` : "",
        "",
        "Property Details / Requirements:",
        values.description,
        attachmentNames ? `\nSelected Files (please attach manually to this email if helpful): ${attachmentNames}` : "",
      ]
    );

    setMailtoHref(mailto);
    setReferenceCode(ref);
    reset();
    setFloorPlanFile(null);
    setPropertyPhotoFiles([]);
  };

  if (referenceCode) {
    return (
      <div className="rounded-[4px] border border-[#125D60] bg-[#F8F7F4] p-8 lg:p-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[#125D60]" aria-hidden="true" />
          <div>
            <p className="nv-eyebrow text-[#125D60]">Enquiry Prepared</p>
            <h2 className="nv-h3 mt-2 text-[#202422]">
              Thank you for contacting Natural Vastu.
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#626A65]">
              Your consultation summary has been generated with a unique reference number.
              To send your details or floor plans immediately to our consultancy desk, click
              &ldquo;Send via Email App&rdquo; or call us directly.
            </p>
            <div className="mt-6 inline-block rounded-[4px] border border-[#D9DEDA] bg-white px-5 py-3">
              <p className="text-[12px] font-semibold tracking-wider text-[#626A65] uppercase">
                Enquiry Reference Number
              </p>
              <p className="mt-1 text-[20px] font-bold tracking-wide text-[#125D60]">
                {referenceCode}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {mailtoHref && (
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#125D60] px-5 py-2.5 text-[13.5px] font-medium text-white hover:bg-[#173C3B]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send via Email App
                </a>
              )}
              <a
                href={formatPhoneHref(WEBSITE_SETTINGS.phone_primary)}
                className="inline-flex items-center gap-2 rounded-[4px] border border-[#202422] px-5 py-2.5 text-[13.5px] font-medium text-[#202422] hover:bg-[#202422] hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {WEBSITE_SETTINGS.phone_primary}
              </a>
              <button
                type="button"
                onClick={() => {
                  setReferenceCode(null);
                  setMailtoHref(null);
                }}
                className="inline-flex items-center gap-2 rounded-[4px] border border-[#D9DEDA] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#202422] hover:border-[#125D60]"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 rounded-[4px] border border-[#D9DEDA] bg-white p-6 sm:p-8 lg:p-10"
    >
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website_hp")}
      />

      {serverError && (
        <div
          role="alert"
          className="rounded-[4px] border border-red-300 bg-red-50 px-4 py-3 text-[14px] text-red-800"
        >
          {serverError}
        </div>
      )}

      {fileError && (
        <div
          role="alert"
          className="rounded-[4px] border border-red-300 bg-red-50 px-4 py-3 text-[14px] text-red-800"
        >
          {fileError}
        </div>
      )}

      <div className="space-y-2 border-b border-[#D9DEDA] pb-5">
        <span className="block text-[14px] font-semibold text-[#202422]">
          Property Type <span className="text-[#125D60]">*</span>
        </span>
        <div
          className="flex flex-wrap gap-2"
          role="radiogroup"
          aria-label="Property Type"
        >
          {(["Residential", "Commercial", "Industrial", "Plot & Property", "Other"] as const).map(
            (typeOption) => {
              const active = watch("property_type") === typeOption;
              return (
                <button
                  key={typeOption}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() =>
                    setValue("property_type", typeOption, { shouldValidate: true })
                  }
                  className={cn(
                    "min-h-[42px] rounded-[4px] border px-4 py-2 text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]",
                    active
                      ? "border-[#125D60] bg-[#125D60] text-white"
                      : "border-[#D9DEDA] bg-[#F8F7F4] text-[#202422] hover:border-[#125D60]"
                  )}
                >
                  {typeOption}
                </button>
              );
            }
          )}
        </div>
        <select
          id="property_type"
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
        {errors.property_type && (
          <p className="text-[13px] text-red-700">{errors.property_type.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="full_name" className="block text-[14px] font-semibold text-[#202422]">
            Full Name <span className="text-[#125D60]">*</span>
          </label>
          <input
            id="full_name"
            type="text"
            autoComplete="name"
            className="mt-2 h-12 w-full rounded-[3px] border border-[#D9DEDA] bg-white px-4 text-[15px] text-[#202422] transition-colors duration-160 focus:border-[#125D60] focus:outline-none"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.full_name)}
            {...register("full_name")}
          />
          {errors.full_name && (
            <p className="mt-1.5 text-[13px] text-red-700">{errors.full_name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="mobile_number" className="block text-[14px] font-semibold text-[#202422]">
            Mobile Number <span className="text-[#125D60]">*</span>
          </label>
          <input
            id="mobile_number"
            type="tel"
            autoComplete="tel"
            className="mt-2 h-12 w-full rounded-[3px] border border-[#D9DEDA] bg-white px-4 text-[15px] text-[#202422] transition-colors duration-160 focus:border-[#125D60] focus:outline-none"
            placeholder="+91 98XXXXXXXX"
            aria-invalid={Boolean(errors.mobile_number)}
            {...register("mobile_number")}
          />
          {errors.mobile_number && (
            <p className="mt-1.5 text-[13px] text-red-700">{errors.mobile_number.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-[14px] font-semibold text-[#202422]">
            Email Address <span className="text-[12.5px] font-normal text-[#626A65]">(Optional)</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="mt-2 h-12 w-full rounded-[3px] border border-[#D9DEDA] bg-white px-4 text-[15px] text-[#202422] transition-colors duration-160 focus:border-[#125D60] focus:outline-none"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1.5 text-[13px] text-red-700">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="city" className="block text-[14px] font-semibold text-[#202422]">
            City <span className="text-[#125D60]">*</span>
          </label>
          <input
            id="city"
            type="text"
            className="mt-2 h-12 w-full rounded-[3px] border border-[#D9DEDA] bg-white px-4 text-[15px] text-[#202422] transition-colors duration-160 focus:border-[#125D60] focus:outline-none"
            placeholder="e.g. Kanpur, Lucknow, Delhi"
            aria-invalid={Boolean(errors.city)}
            {...register("city")}
          />
          {errors.city && (
            <p className="mt-1.5 text-[13px] text-red-700">{errors.city.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="required_service" className="block text-[14px] font-semibold text-[#202422]">
            Required Service <span className="text-[#125D60]">*</span>
          </label>
          <select
            id="required_service"
            className="mt-2 h-12 w-full rounded-[3px] border border-[#D9DEDA] bg-white px-4 text-[15px] text-[#202422] transition-colors duration-160 focus:border-[#125D60] focus:outline-none"
            {...register("required_service")}
          >
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="Astrology Consultancy">Astrology Consultancy</option>
            <option value="General Vastu Consultation">General Vastu Consultation</option>
          </select>
          {errors.required_service && (
            <p className="mt-1.5 text-[13px] text-red-700">{errors.required_service.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="preferred_date" className="block text-[14px] font-semibold text-[#202422]">
            Preferred Consultation Date{" "}
            <span className="text-[12.5px] font-normal text-[#626A65]">(Optional)</span>
          </label>
          <input
            id="preferred_date"
            type="date"
            className="mt-2 h-12 w-full rounded-[3px] border border-[#D9DEDA] bg-white px-4 text-[15px] text-[#202422] transition-colors duration-160 focus:border-[#125D60] focus:outline-none"
            {...register("preferred_date")}
          />
        </div>

        <div>
          <label htmlFor="preferred_mode" className="block text-[14px] font-semibold text-[#202422]">
            Preferred Mode{" "}
            <span className="text-[12.5px] font-normal text-[#626A65]">(Optional)</span>
          </label>
          <select
            id="preferred_mode"
            className="mt-2 h-12 w-full rounded-[3px] border border-[#D9DEDA] bg-white px-4 text-[15px] text-[#202422] transition-colors duration-160 focus:border-[#125D60] focus:outline-none"
            {...register("preferred_mode")}
          >
            <option value="">No preference</option>
            <option value="On-site Visit">On-site Visit</option>
            <option value="Online / Plan Review">Online / Plan Review</option>
            <option value="Either">Either</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-[14px] font-semibold text-[#202422]">
          Description of Requirement <span className="text-[#125D60]">*</span>
        </label>
        <textarea
          id="description"
          rows={4}
          aria-invalid={Boolean(errors.description)}
          className="mt-2 min-h-[132px] w-full rounded-[3px] border border-[#D9DEDA] bg-white px-4 py-3 text-[15px] text-[#202422] transition-colors duration-160 focus:border-[#125D60] focus:outline-none"
          placeholder="Briefly share your property status (under construction / ready / rented), approximate area, and what guidance you are looking for."
          {...register("description")}
        />
        {errors.description && (
          <p className="mt-1.5 text-[13px] text-red-700">{errors.description.message}</p>
        )}
      </div>

      {/* Optional Private Attachments */}
      <div className="grid grid-cols-1 gap-6 border-t border-[#D9DEDA] pt-6 sm:grid-cols-2">
        <div>
          <label htmlFor="floor_plan" className="flex items-center gap-2 text-[14px] font-semibold text-[#202422]">
            <FileUp className="h-4 w-4 text-[#125D60]" aria-hidden="true" />
            <span>Property Floor Plan (Optional)</span>
          </label>
          <p className="mt-1 text-[12.5px] text-[#626A65]">
            PDF, JPG, PNG, or WEBP (listed in your email enquiry summary).
          </p>
          <input
            id="floor_plan"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.webp"
            onChange={handleFloorPlanChange}
            className="mt-2 block w-full text-[13.5px] text-[#626A65] file:mr-4 file:rounded-[4px] file:border file:border-[#D9DEDA] file:bg-[#F8F7F4] file:px-4 file:py-2 file:text-[13px] file:font-semibold file:text-[#202422] hover:file:border-[#125D60]"
          />
        </div>

        <div>
          <label htmlFor="property_photos" className="flex items-center gap-2 text-[14px] font-semibold text-[#202422]">
            <FileUp className="h-4 w-4 text-[#125D60]" aria-hidden="true" />
            <span>Property Photographs (Optional)</span>
          </label>
          <p className="mt-1 text-[12.5px] text-[#626A65]">
            Up to 4 images (JPG, PNG, WEBP, max 10 MB each).
          </p>
          <input
            id="property_photos"
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.webp"
            onChange={handlePhotosChange}
            className="mt-2 block w-full text-[13.5px] text-[#626A65] file:mr-4 file:rounded-[4px] file:border file:border-[#D9DEDA] file:bg-[#F8F7F4] file:px-4 file:py-2 file:text-[13px] file:font-semibold file:text-[#202422] hover:file:border-[#125D60]"
          />
        </div>
      </div>

      {/* Privacy Consent */}
      <div className="border-t border-[#D9DEDA] pt-6">
        <label className="flex items-start gap-3 text-[14px] text-[#626A65]">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-[#D9DEDA] accent-[#125D60]"
            {...register("privacy_consent")}
          />
          <span>
            I agree to Natural Vastu storing and reviewing these details and attached
            property documents solely to respond to my consultation enquiry, in
            accordance with the{" "}
            <Link href="/privacy-policy" className="font-semibold text-[#125D60] underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.privacy_consent && (
          <p className="mt-1.5 text-[13px] text-red-700">
            {errors.privacy_consent.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group inline-flex h-[48px] items-center justify-center gap-2 rounded-[4px] bg-[#125D60] px-7 text-[14.5px] font-medium text-white transition-colors hover:bg-[#173C3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60] disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <span>Submit Consultation Enquiry</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
