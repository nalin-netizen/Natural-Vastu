"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { ContactIdentityFields } from "@/components/forms/ContactFields";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { useEnquiry } from "@/components/forms/useEnquiry";
import {
  ConsentField,
  FieldGroup,
  HoneypotField,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/ui/Field";
import { consultationCreateSchema } from "@/lib/validation/schemas";

type Values = z.infer<typeof consultationCreateSchema>;

const PROPERTY_TYPES = consultationCreateSchema.shape.property_type.options;
const EXTRA_SERVICES = [
  "Vastu Consultation",
  "Advanced Energy Vastu",
  "Advanced Vastu",
  "Body Scanning",
  "Gemstone Scanning",
  "Gemstone Selection by Photo",
  "Seven Chakras Healing Through Aura Scanner",
  "Astro Vastu Services",
  "Astrological Consultation: Parashara System",
  "Nadi Astrology",
  "Hastrekha Consultation & Remedies",
  "Astrology Consultancy",
  "General Vastu Consultation",
];
const MODES = [
  { value: "", label: "No preference" },
  { value: "On-site Visit", label: "On-site visit" },
  { value: "Online / Plan Review", label: "Online or plan review" },
  { value: "Either", label: "Either" },
];

export function ConsultationBookingForm({ services }: { services: string[] }) {
  const options = [...services, ...EXTRA_SERVICES];
  const { error, outcome, submit, reset } = useEnquiry();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(consultationCreateSchema),
    defaultValues: {
      property_type: "Residential",
      required_service: options[0],
      preferred_mode: "",
      website_hp: "",
      source_page: "/book-consultation",
    },
  });

  // Links across the site preselect a service or property type. Reading them after mount
  // keeps the form in the static HTML.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service = options.find((option) => option === params.get("service"));
    const property = PROPERTY_TYPES.find((option) => option === params.get("propertyType"));
    if (service) setValue("required_service", service);
    if (property) setValue("property_type", property);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only the initial URL matters
  }, []);

  const onSubmit = (values: Values) =>
    submit({
      type: "consultation",
      referencePrefix: "NV",
      subject: `Consultation enquiry, ${values.property_type}`,
      summary: [
        ["Name", values.full_name],
        ["Mobile", values.mobile_number],
        ["Email", values.email],
        ["City", values.city],
        ["Property type", values.property_type],
        ["Service", values.required_service],
        ["Preferred date", values.preferred_date],
        ["Preferred mode", values.preferred_mode],
        ["Requirements", values.description],
      ],
      payload: {
        full_name: values.full_name,
        mobile_number: values.mobile_number,
        email: values.email || "",
        city: values.city,
        property_type: values.property_type,
        required_service: values.required_service,
        description: values.description,
        preferred_date: values.preferred_date || "",
        preferred_mode: values.preferred_mode || "",
        source_page: values.source_page,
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
      <FieldGroup legend="Your details">
        <ContactIdentityFields register={register} errors={errors} />
      </FieldGroup>
      <div className="border-t border-line pt-8">
        <FieldGroup legend="Your property and consultation">
          <SelectField id="property_type" label="Property type" options={PROPERTY_TYPES} error={errors.property_type} registration={register("property_type")} />
          <SelectField id="required_service" label="Service" options={options} error={errors.required_service} registration={register("required_service")} />
          <SelectField id="preferred_mode" label="Preferred mode" optional options={MODES} registration={register("preferred_mode")} />
          <TextField id="preferred_date" label="Preferred date" type="date" optional registration={register("preferred_date")} />
          <TextAreaField
            id="description"
            label="What would you like help with?"
            placeholder="Property status, approximate area and your main questions"
            className="sm:col-span-2"
            error={errors.description}
            registration={register("description")}
          />
        </FieldGroup>
      </div>
      <ConsentField id="privacy_consent" error={errors.privacy_consent} registration={register("privacy_consent")} />
    </EnquiryForm>
  );
}
