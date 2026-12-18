// Production canonical URL. Override via NEXT_PUBLIC_SITE_URL on preview deploys.
// No trailing slash, so callers can append paths.
const inferredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://shendyppy.vercel.app");

export const SITE_CONFIG = {
  author: "Shendy Putra Perdana Yohansah",
  role: "Product Analyst & Frontend-Focused Full Stack Engineer",
  description:
    "Product Analyst with a full stack engineering background building enterprise HR Tech and FinTech products. I turn fuzzy requests into structured specs engineers can ship, and prototype key flows myself.",
  profileImage: "/assets/Shendy.webp",
  url: inferredUrl,
  locale: "en_US",
};
