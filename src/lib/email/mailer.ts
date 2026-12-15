import { Resend } from "resend";

export interface EmailDispatchResult {
  sent: boolean;
  provider: "resend" | "not_configured";
  error?: string;
}

function getResendClient(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

export async function sendConsultationConfirmationEmail(params: {
  to: string | null;
  fullName: string;
  referenceCode: string;
  service: string;
  propertyType: string;
  adminNotificationEmail: string;
  emailEnabled: boolean;
}): Promise<{ customer: EmailDispatchResult; admin: EmailDispatchResult }> {
  const resend = getResendClient();
  const fromEmail = process.env.RESEND_FROM_EMAIL || "Natural Vastu <no-reply@naturalvastu.com>";

  if (!resend || !params.emailEnabled) {
    return {
      customer: { sent: false, provider: "not_configured" },
      admin: { sent: false, provider: "not_configured" },
    };
  }

  let customerResult: EmailDispatchResult = { sent: false, provider: "resend" };
  let adminResult: EmailDispatchResult = { sent: false, provider: "resend" };

  if (params.to) {
    try {
      await resend.emails.send({
        from: fromEmail,
        to: params.to,
        subject: `Natural Vastu — Consultation Enquiry Received (${params.referenceCode})`,
        text: [
          `Namaste ${params.fullName},`,
          "",
          `Thank you for reaching out to Natural Vastu. We have received your consultation enquiry.`,
          "",
          `Enquiry Reference: ${params.referenceCode}`,
          `Property Type: ${params.propertyType}`,
          `Requested Service: ${params.service}`,
          "",
          `Our team will review your details and contact you to coordinate your consultation.`,
          `Please note that appointment slots are confirmed only after direct coordination with our consultancy.`,
          "",
          `Warm regards,`,
          `Natural Vastu — Vastu & Astrology Consultancy`,
          `110/14, 80 Feet Road, Ashok Nagar, Kanpur, Uttar Pradesh – 208012`,
          `Phone: +91 7388733717 | +91 6394727197`,
        ].join("\n"),
      });
      customerResult = { sent: true, provider: "resend" };
    } catch (err) {
      customerResult = {
        sent: false,
        provider: "resend",
        error: err instanceof Error ? err.message : "Email failed",
      };
    }
  }

  try {
    await resend.emails.send({
      from: fromEmail,
      to: params.adminNotificationEmail,
      subject: `[New Consultation Enquiry] ${params.referenceCode} — ${params.fullName}`,
      text: [
        `A new consultation enquiry has been submitted on Natural Vastu.`,
        "",
        `Reference: ${params.referenceCode}`,
        `Name: ${params.fullName}`,
        `Property Type: ${params.propertyType}`,
        `Required Service: ${params.service}`,
        "",
        `Log in to the Admin Dashboard (/admin/consultations) to review full details and attachments.`,
      ].join("\n"),
    });
    adminResult = { sent: true, provider: "resend" };
  } catch (err) {
    adminResult = {
      sent: false,
      provider: "resend",
      error: err instanceof Error ? err.message : "Admin email failed",
    };
  }

  return { customer: customerResult, admin: adminResult };
}

export async function sendGenericEnquiryNotification(params: {
  adminNotificationEmail: string;
  emailEnabled: boolean;
  subject: string;
  bodyText: string;
}): Promise<EmailDispatchResult> {
  const resend = getResendClient();
  const fromEmail = process.env.RESEND_FROM_EMAIL || "Natural Vastu <no-reply@naturalvastu.com>";
  if (!resend || !params.emailEnabled) {
    return { sent: false, provider: "not_configured" };
  }
  try {
    await resend.emails.send({
      from: fromEmail,
      to: params.adminNotificationEmail,
      subject: params.subject,
      text: params.bodyText,
    });
    return { sent: true, provider: "resend" };
  } catch (err) {
    return {
      sent: false,
      provider: "resend",
      error: err instanceof Error ? err.message : "Email failed",
    };
  }
}
