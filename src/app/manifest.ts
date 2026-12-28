import type { MetadataRoute } from "next";

import { siteConfig } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — Full-Stack Developer`,
    short_name: "Jibon",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f7f7f2",
    theme_color: "#0a0c0a",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
