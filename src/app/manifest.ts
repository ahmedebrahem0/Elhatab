import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EL Hatab Outdoor Furniture",
    short_name: "EL Hatab",
    description:
      "واجهة عرض للأثاث الخارجي بتجربة هادئة وحركة ناعمة قابلة للتطوير.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6efe7",
    theme_color: "#9f7657",
    icons: [],
  };
}
