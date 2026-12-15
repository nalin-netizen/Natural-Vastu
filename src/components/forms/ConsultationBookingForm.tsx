"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, FileUp, Loader2 } from "lucide-react";
import Link from "next/link";
import {
  consultationCreateSchema,
  MAX_ATTACHMENT_SIZE_BYTES,
} from "@/lib/validation/schemas";
import type { z } from "zod";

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
  const [floorPlanFile, setFloorPlanFile] = useState<File | null>(null);
  const [propertyPhotoFiles, setPropertyPhotoFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationCreateSchema),
    defaultValues: {
      property_type: defaultPropertyType,
      required_service: defaultService || services[0] || "Vastu Visit",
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

    try {
      const formData = new FormData();
      formData.append("full_name", values.full_name);
      formData.append("mobile_number", values.mobile_number);
      formData.append("email", values.email || "");
      formData.append("city", values.city);
      formData.append("property_type", values.property_type);
      formData.append("required_service", values.required_service);
      formData.append("description", values.description);
      formData.append("preferred_date", values.preferred_date || "");
      formData.append("preferred_mode", values.preferred_mode || "");
      formData.append("privacy_consent", String(values.privacy_consent));
      formData.append("website_hp", values.website_hp || "");
      formData.append("source_page", values.source_page || "/book-consultation");

      if (floorPlanFile) {
        formData.append("floor_plan", floorPlanFile);
      }
      for (const photo of propertyPhotoFiles) {
        formData.append("property_photos", photo);
      }

      const res = await fetch("/api/consultations", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as {
        ok?: boolean;
        reference_code?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setServerError(
          data.error || "Unable to submit your enquiry right now. Please try again."
        );
        return;
      }

      setReferenceCode(data.reference_code || "Submitted");
      reset();
      setFloorPlanFile(null);
      setPropertyPhotoFiles([]);
    } catch {
      setServerError("Network error while submitting your enquiry. Please try again.");
    }
  };

  if (referenceCode) {
    return (
      <div className="rounded-[2px] border border-[#005B5D] bg-[#F8F8F6] p-8 lg:p-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[#005B5D]" aria-hidden="true" />
          <div>
            <p className="nv-eyebrow text-[#005B5D]">Enquiry Received</p>
            <h2 className="nv-h3 mt-2 text-[#080808]">
              Thank you for contacting Natural Vastu.
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#555B5B]">
              Your consultation enquiry has been saved. Our team will review your
              property details and reach out directly to coordinate scheduling.
            </p>
            <div className="mt-6 inline-block rounded-[2px] border border-[#DFE3E1] bg-white px-5 py-3">
              <p className="text-[12px] font-semibold tracking-wider text-[#555B5B] uppercase">
                Enquiry Reference Number
              </p>
              <p className="mt-1 text-[20px] font-bold tracking-wide text-[#005B5D]">
                {referenceCode}
              </p>
            </div>
            <p className="mt-4 text-[13.5px] text-[#555B5B]">
              Please keep this reference number for follow-up communication. Appointment
              dates are confirmed only after direct coordination.
            </p>
            <button
              type="button"
              onClick={() => setReferenceCode(null)}
              className="mt-6 inline-flex items-center gap-2 rounded-[2px] border border-[#1D211F] px-5 py-2.5 text-[13.5px] font-medium text-[#1D211F] hover:bg-[#1D211F] hover:text-white"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 rounded-[2px] border border-[#DFE3E1] bg-white p-6 sm:p-8 lg:p-10"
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
          className="rounded-[2px] border border-red-300 bg-red-50 px-4 py-3 text-[14px] text-red-800"
        >
          {serverError}
        </div>
      )}

      {fileError && (
        <div
          role="alert"
          className="rounded-[2px] border border-red-300 bg-red-50 px-4 py-3 text-[14px] text-red-800"
        >
          {fileError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="full_name" className="block text-[14px] font-semibold text-[#080808]">
            Full Name <span className="text-[#005B5D]">*</span>
          </label>
          <input
            id="full_name"
            type="text"
            autoComplete="name"
            className="mt-2 w-full rounded-[2px] border border-[#DFE3E1] bg-white px-4 py-3 text-[15px] text-[#080808] focus:border-[#005B5D] focus:outline-none"
            placeholder="Your full name"
            {...register("full_name")}
          />
          {errors.full_name && (
            <p className="mt-1.5 text-[13px] text-red-700">{errors.full_name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="mobile_number" className="block text-[14px] font-semibold text-[#080808]">
            Mobile Number <span className="text-[#005B5D]">*</span>
          </label>
          <input
            id="mobile_number"
            type="tel"
            autoComplete="tel"
            className="mt-2 w-full rounded-[2px] border border-[#DFE3E1] bg-white px-4 py-3 text-[15px] text-[#080808] focus:border-[#005B5D] focus:outline-none"
            placeholder="+91 98XXXXXXXX"
            {...register("mobile_number")}
          />
          {errors.mobile_number && (
            <p className="mt-1.5 text-[13px] text-red-700">{errors.mobile_number.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-[14px] font-semibold text-[#080808]">
            Email Address <span className="text-[12.5px] font-normal text-[#555B5B]">(Optional)</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="mt-2 w-full rounded-[2px] border border-[#DFE3E1] bg-white px-4 py-3 text-[15px] text-[#080808] focus:border-[#005B5D] focus:outline-none"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1.5 text-[13px] text-red-700">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="city" className="block text-[14px] font-semibold text-[#080808]">
            City <span className="text-[#005B5D]">*</span>
          </label>
          <input
            id="city"
            type="text"
            className="mt-2 w-full rounded-[2px] border border-[#DFE3E1] bg-white px-4 py-3 text-[15px] text-[#080808] focus:border-[#005B5D] focus:outline-none"
            placeholder="e.g. Kanpur, Lucknow, Delhi"
            {...register("city")}
          />
          {errors.city && (
            <p className="mt-1.5 text-[13px] text-red-700">{errors.city.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="property_type" className="block text-[14px] font-semibold text-[#080808]">
            Property Type <span className="text-[#005B5D]">*</span>
          </label>
          <select
            id="property_type"
            className="mt-2 w-full rounded-[2px] border border-[#DFE3E1] bg-white px-4 py-3 text-[15px] text-[#080808] focus:border-[#005B5D] focus:outline-none"
            {...register("property_type")}
          >
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
            <option value="Industrial">Industrial</option>
            <option value="Plot & Property">Plot &amp; Property</option>
            <option value="Other">Other</option>
          </select>
          {errors.property_type && (
            <p className="mt-1.5 text-[13px] text-red-700">{errors.property_type.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="required_service" className="block text-[14px] font-semibold text-[#080808]">
            Required Service <span className="text-[#005B5D]">*</span>
          </label>
          <select
            id="required_service"
            className="mt-2 w-full rounded-[2px] border border-[#DFE3E1] bg-white px-4 py-3 text-[15px] text-[#080808] focus:border-[#005B5D] focus:outline-none"
            {...register("required_service")}
          >
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="General Vastu Consultation">General Vastu Consultation</option>
          </select>
          {errors.required_service && (
            <p className="mt-1.5 text-[13px] text-red-700">{errors.required_service.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="preferred_date" className="block text-[14px] font-semibold text-[#080808]">
            Preferred Consultation Date{" "}
            <span className="text-[12.5px] font-normal text-[#555B5B]">(Optional)</span>
          </label>
          <input
            id="preferred_date"
            type="date"
            className="mt-2 w-full rounded-[2px] border border-[#DFE3E1] bg-white px-4 py-3 text-[15px] text-[#080808] focus:border-[#005B5D] focus:outline-none"
            {...register("preferred_date")}
          />
        </div>

        <div>
          <label htmlFor="preferred_mode" className="block text-[14px] font-semibold text-[#080808]">
            Preferred Mode{" "}
            <span className="text-[12.5px] font-normal text-[#555B5B]">(Optional)</span>
          </label>
          <select
            id="preferred_mode"
            className="mt-2 w-full rounded-[2px] border border-[#DFE3E1] bg-white px-4 py-3 text-[15px] text-[#080808] focus:border-[#005B5D] focus:outline-none"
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
        <label htmlFor="description" className="block text-[14px] font-semibold text-[#080808]">
          Description of Requirement <span className="text-[#005B5D]">*</span>
        </label>
        <textarea
          id="description"
          rows={4}
          className="mt-2 w-full rounded-[2px] border border-[#DFE3E1] bg-white px-4 py-3 text-[15px] text-[#080808] focus:border-[#005B5D] focus:outline-none"
          placeholder="Briefly share your property status (under construction / ready / rented), approximate area, and what guidance you are looking for."
          {...register("description")}
        />
        {errors.description && (
          <p className="mt-1.5 text-[13px] text-red-700">{errors.description.message}</p>
        )}
      </div>

      {/* Optional Private Attachments */}
      <div className="grid grid-cols-1 gap-6 border-t border-[#DFE3E1] pt-6 sm:grid-cols-2">
        <div>
          <label htmlFor="floor_plan" className="flex items-center gap-2 text-[14px] font-semibold text-[#080808]">
            <FileUp className="h-4 w-4 text-[#005B5D]" aria-hidden="true" />
            <span>Property Floor Plan (Optional)</span>
          </label>
          <p className="mt-1 text-[12.5px] text-[#555B5B]">
            PDF, JPG, PNG, or WEBP (max 10 MB). Stored privately.
          </p>
          <input
            id="floor_plan"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.webp"
            onChange={handleFloorPlanChange}
            className="mt-2 block w-full text-[13.5px] text-[#555B5B] file:mr-4 file:rounded-[2px] file:border file:border-[#DFE3E1] file:bg-[#F8F8F6] file:px-4 file:py-2 file:text-[13px] file:font-semibold file:text-[#080808] hover:file:border-[#005B5D]"
          />
        </div>

        <div>
          <label htmlFor="property_photos" className="flex items-center gap-2 text-[14px] font-semibold text-[#080808]">
            <FileUp className="h-4 w-4 text-[#005B5D]" aria-hidden="true" />
            <span>Property Photographs (Optional)</span>
          </label>
          <p className="mt-1 text-[12.5px] text-[#555B5B]">
            Up to 4 images (JPG, PNG, WEBP, max 10 MB each).
          </p>
          <input
            id="property_photos"
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.webp"
            onChange={handlePhotosChange}
            className="mt-2 block w-full text-[13.5px] text-[#555B5B] file:mr-4 file:rounded-[2px] file:border file:border-[#DFE3E1] file:bg-[#F8F8F6] file:px-4 file:py-2 file:text-[13px] file:font-semibold file:text-[#080808] hover:file:border-[#005B5D]"
          />
        </div>
      </div>

      {/* Privacy Consent */}
      <div className="border-t border-[#DFE3E1] pt-6">
        <label className="flex items-start gap-3 text-[14px] text-[#555B5B]">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-[#DFE3E1] accent-[#005B5D]"
            {...register("privacy_consent")}
          />
          <span>
            I agree to Natural Vastu storing and reviewing these details and attached
            property documents solely to respond to my consultation enquiry, in
            accordance with the{" "}
            <Link href="/privacy-policy" className="font-semibold text-[#005B5D] underline">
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
        className="inline-flex items-center gap-2 rounded-[2px] bg-[#125D60] px-7 py-3 text-[14.5px] font-medium text-white transition-colors hover:bg-[#173C3B] disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <span>Submit Consultation Enquiry</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
