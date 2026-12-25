// Owner-controlled deployment switch. Change to 'portfolio' and rebuild to stop promoting services.
// PUBLIC_SITE_MODE can override this for previews or deployment environments.
export type SiteMode = 'business' | 'portfolio' | 'limited';
const configuredMode = import.meta.env.PUBLIC_SITE_MODE || 'portfolio';
if (!['business', 'portfolio', 'limited'].includes(configuredMode)) {
  throw new Error('PUBLIC_SITE_MODE must be business, portfolio, or limited.');
}
export const siteMode = configuredMode as SiteMode;
export const isLimitedAvailability = siteMode === 'limited';
export const isBusiness = siteMode !== 'portfolio';
export const availabilityMessage = 'Planned engineering support after 5 PM Eastern on weekdays, with weekend work by arrangement. A fit for scheduled cutovers, automation, and project backlog work. Scope, meeting times, and handoff are agreed before work begins.';
export const siteDescription = isLimitedAvailability
  ? 'Young Systems provides scoped engineering services for MSPs and businesses, primarily on weekday evenings and weekends.'
  : isBusiness
  ? 'Young Systems provides migrations, automation, cloud, identity, systems administration, and integrations for MSPs and businesses.'
  : 'Samuel Young’s engineering portfolio covering Microsoft cloud, identity, infrastructure, and automation.';

export const socialLinks = {
  companyLinkedIn: 'https://linkedin.com/company/young-systems',
  personalLinkedIn: 'https://www.linkedin.com/in/cyber-syoung/',
};

export const introBookingUrl = 'https://bookings.cloud.microsoft/book/ProfessionalServices@youngsystemsco.onmicrosoft.com/s/8MjPb3Dvck6ikayTGGDDWA2?ismsaljsauthenabled';
