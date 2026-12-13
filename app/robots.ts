import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // Demo: keep out of search. At launch: allow "/" and disallow /admin, /checkout, /cart.
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
