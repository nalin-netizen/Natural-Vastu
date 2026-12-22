"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { useEnquiry } from "@/components/forms/useEnquiry";
import { ConsentField, HoneypotField, TextAreaField, TextField } from "@/components/ui/Field";
import { productEnquiryCreateSchema } from "@/lib/validation/schemas";

type Input = z.input<typeof productEnquiryCreateSchema>;
type Values = z.output<typeof productEnquiryCreateSchema>;

export function ProductEnquiryForm({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const { error, outcome, submit, reset } = useEnquiry();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Input, unknown, Values>({
    resolver: zodResolver(productEnquiryCreateSchema),
    defaultValues: { product_id: productId, product_name: productName, quantity: 1, website_hp: "" },
  });

  const onSubmit = (values: Values) =>
    submit({
      type: "product",
      referencePrefix: "NVP",
      subject: `Product enquiry, ${productName}`,
      summary: [
        ["Product", productName],
        ["Quantity", values.quantity],
        ["Name", values.full_name],
        ["Mobile", values.mobile_number],
        ["Email", values.email],
        ["City", values.city],
        ["Notes", values.message],
      ],
      payload: {
        product_id: productId,
        product_name: productName,
        full_name: values.full_name,
        mobile_number: values.mobile_number,
        email: values.email || "",
        city: values.city,
        quantity: values.quantity,
        message: values.message || "",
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
        <TextField id="pe_name" label="Full name" autoComplete="name" error={errors.full_name} registration={register("full_name")} />
        <TextField id="pe_phone" label="Mobile number" type="tel" autoComplete="tel" error={errors.mobile_number} registration={register("mobile_number")} />
        <TextField id="pe_email" label="Email" type="email" autoComplete="email" optional error={errors.email} registration={register("email")} />
        <TextField id="pe_city" label="City" autoComplete="address-level2" error={errors.city} registration={register("city")} />
      </div>
      <TextField id="pe_qty" label="Quantity" type="number" min={1} max={100} className="max-w-32" error={errors.quantity} registration={register("quantity")} />
      <TextAreaField id="pe_msg" label="About your space" optional error={errors.message} registration={register("message")} />
      <ConsentField id="pe_consent" error={errors.privacy_consent} registration={register("privacy_consent")} />
    </EnquiryForm>
  );
}
