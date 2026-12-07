// Production canonical URL. Override via NEXT_PUBLIC_SITE_URL on preview deploys.
// No trailing slash, so callers can append paths.
const inferredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://shendyppy.vercel.app");

export const SITE_CONFIG = {
  author: "Shendy Putra Perdana Yohansah",
  role: "Product Analyst & Frontend-Focused Full Stack Engineer",
  description:
    "Product Analyst with a full stack engineering background and 4+ years shipping HR Tech and FinTech products. I turn fuzzy ideas into specs engineers can ship, and prototype the flows myself.",
  profileImage: "/assets/Shendy.webp",
  url: inferredUrl,
  locale: "en_US",
};
