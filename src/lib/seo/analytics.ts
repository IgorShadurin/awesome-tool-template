import { ANALYTICS } from "@/config/branding";

export { ANALYTICS };

export const SEO_SOCIAL = {
  linkedIn: ANALYTICS.twitterHandle,
  twitter: ANALYTICS.twitterHandle,
} as const;

export function getSeoAnalyticsConfig() {
  return ANALYTICS;
}
