import { useEffect } from "react";

/**
 * Keeps document title, robots directive, and canonical URL in sync per route.
 */
export function usePageMeta({ title, robots = "index, follow, max-image-preview:large", canonicalPath }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta && robots) {
      robotsMeta.setAttribute("content", robots);
    }

    if (canonicalPath) {
      const canonicalLink = document.querySelector('link[rel="canonical"]');
      if (canonicalLink) {
        const currentHref = canonicalLink.getAttribute("href") || "";
        if (!currentHref.startsWith("http")) {
          canonicalLink.setAttribute("href", `${window.location.origin}${canonicalPath}`);
        }
      }
    }
  }, [title, robots, canonicalPath]);
}
