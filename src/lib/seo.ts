import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL, absoluteUrl } from "@/lib/site";

type PageSeoInput = {
  title?: string;
  absoluteTitle?: string;
  description?: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  absoluteTitle,
  description = SITE_DESCRIPTION,
  path,
  image = "/og.jpg",
  imageAlt = SITE_NAME,
  type = "website",
  noIndex = false,
}: PageSeoInput): Metadata {
  const pageTitle = absoluteTitle ?? title;
  const canonical = path === "/" ? "/" : path;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type,
      locale: "en_US",
      url: canonical,
      siteName: SITE_NAME,
      title: pageTitle ?? SITE_TITLE,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle ?? SITE_TITLE,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function createNoIndexMetadata(title: string, path: string): Metadata {
  return createPageMetadata({
    title,
    description: `${title} at ${SITE_NAME}.`,
    path,
    noIndex: true,
  });
}

export function jsonLdScript(data: unknown) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: absoluteUrl("/logo.png"),
        email: "info@glowfash.com",
        telephone: "+1-800-222-4545",
        address: {
          "@type": "PostalAddress",
          streetAddress: "123 Street",
          addressLocality: "New York City",
          addressRegion: "NY",
          postalCode: "10001",
          addressCountry: "US",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/shop?search={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
