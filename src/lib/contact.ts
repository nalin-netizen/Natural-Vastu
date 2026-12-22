import { WEBSITE_SETTINGS as settings } from "@/data/static-site";
import { formatPhoneHref } from "@/lib/utils";

const address = `${settings.address_line}, ${settings.city}, ${settings.state} ${settings.postal_code}, ${settings.country}`;

export function whatsappHref(message: string): string {
  return `https://wa.me/${settings.phone_primary.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export const contact = {
  address,
  mapHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  emailHref: `mailto:${settings.email_official}`,
  phoneHref: formatPhoneHref(settings.phone_primary),
  phones: [settings.phone_primary, settings.phone_secondary].map((label) => ({
    label,
    href: formatPhoneHref(label),
  })),
  social: [
    { label: "Facebook", href: settings.facebook_url },
    { label: "Instagram", href: settings.instagram_url },
    { label: "X (Twitter)", href: settings.twitter_url },
  ].filter((item) => item.href),
};
