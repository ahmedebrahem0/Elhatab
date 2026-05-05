import type { Metadata } from "next";

import { siteConfig } from "@/src/config/site";

type OpenGraphInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export function buildOpenGraph({
  title,
  description,
  path = "/",
  image = siteConfig.ogImage,
}: OpenGraphInput): Metadata["openGraph"] {
  return {
    type: "website",
    locale: "ar_EG",
    title,
    description,
    url: new URL(path, siteConfig.url).toString(),
    siteName: siteConfig.name,
    images: [
      {
        url: new URL(image, siteConfig.url).toString(),
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  };
}
