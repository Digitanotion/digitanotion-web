// Company facts and navigation, shared by the header, footer, homepage and
// structured data so they always say the same thing.

export const SITE_URL = "https://www.digitanotion.com.ng";
export const PORTAL_URL = "https://academy.digitanotion.com.ng";
export const REGISTER_URL = `${PORTAL_URL}/register`;
export const ORG_ID = `${SITE_URL}/#organization`;

export const contact = {
  phone: "+234 807 373 5836",
  phoneHref: "tel:+2348073735836",
  email: "hello@digitanotion.com.ng",
  whatsapp:
    "https://wa.me/2348073735836?text=Hi!%20I%20am%20interested%20in%20your%20services",
  street: "Suite 6, Mgbajiaka Area, Along Onitsha-Enugu Expressway",
  landmark: "Opposite East-End Hotel",
  city: "Awka",
  state: "Anambra State",
  hours: "Monday to Friday, 9am to 4pm",
};

export const socials = [
  { name: "Facebook", href: "https://facebook.com/digitanotion" },
  { name: "Instagram", href: "https://www.instagram.com/digitanotionsystems/" },
  { name: "X", href: "https://twitter.com/digitanotion" },
  { name: "LinkedIn", href: "https://linkedin.com/company/digitanotion" },
  { name: "YouTube", href: "https://youtube.com/@digitanotion" },
];

// The four parts of the business. The homepage chapters, Explore menu and
// footer all follow this order.
export const pillars = [
  {
    id: "build",
    name: "Build",
    line: "Apps, websites and platforms",
    links: [
      { label: "App and web development", note: "Web, iOS and Android", href: "/services/app-development" },
      { label: "Software development", note: "Systems for your operations", href: "/services/software-development" },
      { label: "Product design", note: "Interfaces people understand", href: "/services/product-design" },
      { label: "Edgrid", note: "Free websites for schools", href: "https://edgrid.net" },
    ],
  },
  {
    id: "protect",
    name: "Protect",
    line: "Cybersecurity for businesses",
    links: [
      { label: "CyBouncer", note: "Managed security plans", href: "/services/cybouncer" },
      { label: "Security services", note: "Ethical hacking and response", href: "/services/cyber-security" },
    ],
  },
  {
    id: "train",
    name: "Train",
    line: "Digitanotion Academy",
    links: [
      { label: "Computing Essentials", note: "Start from zero", href: "/academy/computing-essentials" },
      { label: "Web Fundamentals", note: "HTML, CSS and JavaScript", href: "/academy/web-fundamentals" },
      { label: "Cybersecurity Foundations", note: "Your first security course", href: "/academy/cyber-foundations" },
      { label: "All courses", note: "Fees, levels and dates", href: "/academy" },
    ],
  },
  {
    id: "community",
    name: "Community",
    line: "Programmes for young people",
    links: [
      { label: "CySAP Africa", note: "Cyber safety in schools", href: "/cysapafrica" },
      { label: "Tech6Project", note: "Six-month internship", href: "/tech6project" },
      { label: "Innovation Labs", note: "DILS, for schools", href: "/dils" },
    ],
  },
];

export const companyLinks = [
  { label: "About", href: "/about" },
  { label: "All services", href: "/services" },
  { label: "Workspace", href: "/workspace" },
  { label: "Careers", href: "/careers" },
  { label: "Verify a certificate", href: "/academy/validate-certificate" },
  { label: "Contact", href: "/contact" },
];

export const legalLinks = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Client terms", href: "/terms/clients" },
  { label: "Academy terms", href: "/terms/academy" },
  { label: "Refunds", href: "/refunds" },
  { label: "Cookies", href: "/cookies" },
  { label: "Website terms", href: "/terms" },
];
