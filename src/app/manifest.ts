import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MapIt Technologies",
    short_name: "MapIt",
    description:
      "MapIt Technologies designs and builds custom business websites, staff and customer portals, direct ordering systems, and online stores.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f4f9",
    theme_color: "#04724d",
    icons: [
      {
        src: "/images/mapit-logo.png",
        sizes: "1014x355",
        type: "image/png",
      },
    ],
  };
}
