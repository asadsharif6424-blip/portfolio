// Uses your own domain if set, otherwise the address Vercel provides automatically.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000");
