/**
 * Visual Editing & Presentation Tool Helper
 * Bridges Sanity Studio Presentation Tool with the React frontend
 * using official @sanity/visual-editing and Comlink protocol.
 */
import {
  createDataAttribute as sanityCreateDataAttribute,
} from '@sanity/visual-editing';

export const STUDIO_URL =
  import.meta.env.VITE_SANITY_STUDIO_URL || 'https://shafi-seo.sanity.studio';
export const PROJECT_ID =
  import.meta.env.VITE_SANITY_PROJECT_ID || 'trjhguns';
export const DATASET =
  import.meta.env.VITE_SANITY_DATASET || 'production';

export interface CreateDataAttributeProps {
  id: string;
  type: string;
  path?: string;
  baseUrl?: string;
}

export interface DataAttributeBuilder {
  toString: () => string;
  scope: (nestedPath: string) => string;
  combine: (nestedPath: string) => string;
}

/**
 * Creates a document-level data attribute builder using official Sanity format.
 * Safeguarded to never throw if path is omitted or empty.
 */
export function createDocDataAttribute(id: string, type: string) {
  const baseAttr = sanityCreateDataAttribute({
    projectId: PROJECT_ID,
    dataset: DATASET,
    baseUrl: STUDIO_URL,
    id,
    type,
  });

  return (path?: any) => {
    if (!path || (Array.isArray(path) && path.length === 0) || path === '') {
      return {
        toString: () =>
          `id=${encodeURIComponent(id)};type=${encodeURIComponent(type)};base=${encodeURIComponent(STUDIO_URL)}`,
        scope: (sub: any) => baseAttr(sub),
        combine: (sub: any) => baseAttr(sub),
      };
    }
    return baseAttr(path);
  };
}

/**
 * Creates a data-sanity attribute for a specific section block or field in page.sections
 */
export function createSectionDataAttribute(sectionKey: string, field?: string): string {
  const pageAttr = createDocDataAttribute('homePage', 'page');
  const path = field
    ? ['sections', { _key: sectionKey }, field]
    : ['sections', { _key: sectionKey }];
  return pageAttr(path).toString();
}

/**
 * Flexible createDataAttribute helper supporting both legacy string format
 * and official Sanity Studio path resolution.
 */
export function createDataAttribute(props: CreateDataAttributeProps): DataAttributeBuilder {
  const { id, type, path, baseUrl = STUDIO_URL } = props;
  const base = sanityCreateDataAttribute({
    projectId: PROJECT_ID,
    dataset: DATASET,
    baseUrl,
    id,
    type,
  });

  const resolvePathString = (subPath?: string): string => {
    const fullPath = subPath
      ? path
        ? `${path}.${subPath}`
        : subPath
      : path || '';

    if (!fullPath) {
      return `id=${encodeURIComponent(id)};type=${encodeURIComponent(type)};base=${encodeURIComponent(baseUrl)}`;
    }
    return base(fullPath).toString();
  };

  return {
    toString: () => resolvePathString(),
    scope: (nested: string) => resolvePathString(nested),
    combine: (nested: string) => resolvePathString(nested),
  };
}

/**
 * Detects whether the current page is running inside Sanity Studio Presentation
 * iframe or has active preview flags.
 */
export function isVisualEditingActive(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const isInsideIframe = window.self !== window.top;
    const urlParams = new URLSearchParams(window.location.search);
    const hasPreviewParam =
      urlParams.get('preview') === 'true' ||
      urlParams.get('previewMode') === 'true' ||
      urlParams.has('sanity-preview');

    return isInsideIframe || hasPreviewParam;
  } catch {
    return false;
  }
}

/**
 * Fallback message dispatcher to focus an element in Sanity Studio
 */
export function sendStudioFocus(node: { id: string; type: string; path?: string }): void {
  if (typeof window === 'undefined' || window.self === window.top) return;

  const payload = {
    type: 'visual-editing/focus',
    data: {
      id: node.id,
      type: node.type,
      path: node.path || '',
      baseUrl: STUDIO_URL,
    },
  };

  try {
    window.parent.postMessage(payload, '*');
    window.parent.postMessage(
      {
        type: 'overlay/focus',
        data: payload.data,
      },
      '*'
    );
  } catch (err) {
    console.debug('[VisualEditing] postMessage notice:', err);
  }
}
