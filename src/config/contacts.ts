import { CONTACT_EMAIL, SUPPORT_EMAIL, SUPPORT_PHONE } from "@/config/branding";

const FALLBACK_CONTACT_EMAIL = "contact@example.com";

export function getContactEmail(): string {
  return CONTACT_EMAIL || FALLBACK_CONTACT_EMAIL;
}

export function getSupportEmail(): string {
  return SUPPORT_EMAIL || getContactEmail();
}

export function getSupportPhone(): string | null {
  return SUPPORT_PHONE || null;
}

export const PROJECT_CONTACTS = {
  supportEmail: getSupportEmail(),
  contactEmail: getContactEmail(),
};
