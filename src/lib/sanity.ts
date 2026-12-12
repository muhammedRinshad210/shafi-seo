import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { isVisualEditingActive, STUDIO_URL, PROJECT_ID, DATASET } from './visualEditing';

export { stegaClean } from '@sanity/client/stega';

// Environment variables configured in Vite or GitHub Actions
export const projectId = PROJECT_ID;
export const dataset = DATASET;
export const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || '2024-01-01';
export const studioUrl = STUDIO_URL;

// Read-only client detection
export const isSanityConfigured = Boolean(projectId && projectId.trim() !== '');

/**
 * Creates a Sanity Client instance.
 * When in preview / visual editing mode (e.g. in Presentation Tool iframe):
 * - useCdn: false (bypasses CDN cache so edits appear immediately)
 * - stega: { enabled: true, studioUrl } (embeds Content Source Map invisible markers for click-to-edit overlays)
 * For public website visitors:
 * - useCdn: true (cached at edge for high speed)
 * - stega: { enabled: false } (clean markup without stega characters)
 */
export function createSanityClient(preview = isVisualEditingActive()) {
  if (!isSanityConfigured) return null;
  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: !preview,
    stega: {
      enabled: preview,
      studioUrl,
    },
  });
}

export const sanityClient = createSanityClient();

// Image URL builder instance
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const builder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

/**
 * Safe Image URL Builder
 * Allows generating responsive, optimized WebP URLs from Sanity image assets.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function urlFor(source: any) {
  if (!builder || !source) return null;
  return builder.image(source);
}

/**
 * GROQ Queries for website content & page builder
 */
export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]`;
export const PAGE_QUERY = `*[_type == "page" && (slug.current == "home" || _id in ["homePage", "drafts.homePage"])][0]`;
export const SERVICES_QUERY = `*[_type == "service" && published == true] | order(order asc)`;
export const PROJECTS_QUERY = `*[_type == "project" && published == true] | order(order asc)`;
export const FAQ_QUERY = `*[_type == "faq" && published == true] | order(order asc)`;
export const INSIGHTS_QUERY = `*[_type == "insight" && published == true] | order(order asc)`;

export {
  createDataAttribute,
  createDocDataAttribute,
  createSectionDataAttribute,
  isVisualEditingActive,
  sendStudioFocus,
  STUDIO_URL,
} from './visualEditing';
