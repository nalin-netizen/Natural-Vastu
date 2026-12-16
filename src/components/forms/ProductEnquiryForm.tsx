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
import { productEnquiryCreateSchema } from "@/lib/validation/schemas";
import type { z } from "zod";

type FormInput = z.input<typeof productEnquiryCreateSchema>;
type FormValues = z.output<typeof productEnquiryCreateSchema>;

export function ProductEnquiryForm({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(productEnquiryCreateSchema),
    defaultValues: {
      product_id: productId,
      product_name: productName,
      quantity: 1,
      website_hp: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setServerError(null);
    if (values.website_hp) {
      setReferenceCode("NVP-SUBMITTED");
      return;
    }

    const ref = generateStaticReferenceCode("NVP");
    const result = await dispatchStaticEnquiry({
      type: "product",
      reference_code: ref,
      product_id: productId,
      product_name: productName,
      full_name: values.full_name,
      mobile_number: values.mobile_number,
      email: values.email || "",
      city: values.city || "",
      quantity: values.quantity,
      message: values.message || "",
    });

    if (!result.ok) {
      setServerError(result.error || "Unable to submit enquiry.");
      return;
    }

    setMailtoHref(
      buildEnquiryMailto(`Product Enquiry (${ref}) — ${productName}`, [
        `Reference Code: ${ref}`,
        `Product: ${productName}`,
        `Quantity: ${values.quantity}`,
        `Full Name: ${values.full_name}`,
        `Mobile: ${values.mobile_number}`,
        values.email ? `Email: ${values.email}` : "",
        values.city ? `City: ${values.city}` : "",
        values.message ? `\nRequirements:\n${values.message}` : "",
      ])
    );
    setReferenceCode(ref);
    reset({ product_id: productId, product_name: productName, quantity: 1 });
  };

  if (referenceCode) {
    return (
      <div className="rounded-[4px] border border-[#125D60] bg-[#F8F7F4] p-6">
        <CheckCircle2 className="h-6 w-6 text-[#125D60]" aria-hidden="true" />
        <h3 className="mt-3 text-[19px] font-semibold text-[#202422]">
          Product Enquiry Ready
        </h3>
        <p className="mt-2 text-[14.5px] text-[#626A65]">
          Reference: <strong className="text-[#125D60]">{referenceCode}</strong>. Send this
          enquiry via your email app or call us for product guidance.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {mailtoHref && (
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#125D60] px-3.5 py-2 text-[13px] font-medium text-white hover:bg-[#173C3B]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Email Enquiry
            </a>
          )}
          <a
            href={formatPhoneHref(WEBSITE_SETTINGS.phone_primary)}
            className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#202422] px-3.5 py-2 text-[13px] font-medium text-[#202422]"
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
      className="space-y-4 rounded-[4px] border border-[#D9DEDA] bg-[#F6F5F1] p-6"
    >
      <input type="hidden" {...register("product_id")} />
      <input type="hidden" {...register("product_name")} />
      <input type="text" tabIndex={-1} className="hidden" {...register("website_hp")} />

      <h3 className="nv-h4 text-[#202422]">Enquire About This Product</h3>
      <p className="text-[14px] text-[#626A65]">
        Products are recommended on an enquiry-first basis suited to your space.
      </p>

      {serverError && (
        <div role="alert" className="rounded-[4px] border border-red-300 bg-red-50 px-3 py-2 text-[13.5px] text-red-800">
          {serverError}
        </div>
      )}

      <div>
        <label htmlFor="pe_name" className="block text-[13.5px] font-semibold text-[#202422]">
          Full Name *
        </label>
        <input
          id="pe_name"
          type="text"
          className="mt-1.5 w-full rounded-[4px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[14.5px]"
          {...register("full_name")}
        />
        {errors.full_name && <p className="mt-1 text-[12.5px] text-red-700">{errors.full_name.message}</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pe_phone" className="block text-[13.5px] font-semibold text-[#202422]">
            Mobile Number *
          </label>
          <input
            id="pe_phone"
            type="tel"
            className="mt-1.5 w-full rounded-[4px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[14.5px]"
            {...register("mobile_number")}
          />
          {errors.mobile_number && <p className="mt-1 text-[12.5px] text-red-700">{errors.mobile_number.message}</p>}
        </div>
        <div>
          <label htmlFor="pe_city" className="block text-[13.5px] font-semibold text-[#202422]">
            City *
          </label>
          <input
            id="pe_city"
            type="text"
            className="mt-1.5 w-full rounded-[4px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[14.5px]"
            {...register("city")}
          />
          {errors.city && <p className="mt-1 text-[12.5px] text-red-700">{errors.city.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pe_email" className="block text-[13.5px] font-semibold text-[#202422]">
            Email (Optional)
          </label>
          <input
            id="pe_email"
            type="email"
            className="mt-1.5 w-full rounded-[4px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[14.5px]"
            {...register("email")}
          />
        </div>
        <div>
          <label htmlFor="pe_qty" className="block text-[13.5px] font-semibold text-[#202422]">
            Quantity
          </label>
          <input
            id="pe_qty"
            type="number"
            min={1}
            max={100}
            className="mt-1.5 w-full rounded-[4px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[14.5px]"
            {...register("quantity")}
          />
        </div>
      </div>

      <div>
        <label htmlFor="pe_msg" className="block text-[13.5px] font-semibold text-[#202422]">
          Notes / Property Context (Optional)
        </label>
        <textarea
          id="pe_msg"
          rows={3}
          className="mt-1.5 w-full rounded-[4px] border border-[#D9DEDA] bg-white px-3.5 py-2.5 text-[14.5px]"
          {...register("message")}
        />
      </div>

      <label className="flex items-start gap-2.5 text-[13px] text-[#626A65]">
        <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#125D60]" {...register("privacy_consent")} />
        <span>
          I accept the{" "}
          <Link href="/privacy-policy" className="font-semibold text-[#125D60] underline">
            Privacy Policy
          </Link>{" "}
          for this enquiry.
        </span>
      </label>
      {errors.privacy_consent && (
        <p className="text-[12.5px] text-red-700">{errors.privacy_consent.message}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#125D60] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#173C3B] disabled:opacity-60"
      >
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}
        <span>{isSubmitting ? "Sending..." : "Send Product Enquiry"}</span>
      </button>
    </form>
  );
}
