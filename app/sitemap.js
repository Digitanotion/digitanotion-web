// app/sitemap.js
import { SITE_URL } from "@/modules/home/site";

const routes = {
  "": 1,
  "/start-a-project": 0.9,
  "/services": 0.9,
  "/services/app-development": 0.9,
  "/services/software-development": 0.8,
  "/services/product-design": 0.7,
  "/services/cyber-security": 0.9,
  "/services/cybouncer": 0.9,
  "/academy": 0.9,
  "/academy/computing-essentials": 0.8,
  "/academy/web-fundamentals": 0.8,
  "/academy/web-frontend-engineering": 0.8,
  "/academy/backend-engineer": 0.8,
  "/academy/fullstack-web": 0.8,
  "/academy/mobile-app": 0.8,
  "/academy/data-analysis": 0.8,
  "/academy/product-design": 0.8,
  "/academy/cyber-foundations": 0.8,
  "/academy/soc-analyst-1": 0.8,
  "/academy/ethical-hacking": 0.8,
  "/cysapafrica": 0.7,
  "/tech6project": 0.7,
  "/dils": 0.7,
  "/workspace": 0.7,
  "/about": 0.6,
  "/contact": 0.6,
  "/careers": 0.5,
  "/privacy": 0.2,
  "/terms": 0.2,
  "/terms/clients": 0.2,
  "/terms/academy": 0.2,
  "/refunds": 0.2,
  "/cookies": 0.2,
};

export default function sitemap() {
  return Object.entries(routes).map(([path, priority]) => ({
    url: `${SITE_URL}${path || "/"}`,
    changeFrequency: "weekly",
    priority,
  }));
}
