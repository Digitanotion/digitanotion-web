/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com"],
    // AVIF first: smaller than WebP at the same quality.
    formats: ["image/avif", "image/webp"],
  },
  // Old addresses that other sites and search engines still link to.
  async redirects() {
    return [
      ["/academy/register", "https://academy.digitanotion.com.ng/register"],
      ["/academy/web-development", "/academy/web-fundamentals"],
      ["/academy/cyber-security", "/academy/cyber-foundations"],
      ["/services/software-development/request-quote", "/start-a-project"],
      ["/services/dils", "/dils"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
