/**
 * ============================================================
 * PLACEHOLDER COMPANY DETAILS — swap these for real data later.
 * ============================================================
 */
export const site = {
  brand: "Pigment Studio", // PLACEHOLDER
  tagline: "Premium paints & finishes",
  whatsapp: "919876543210", // PLACEHOLDER — digits only, country code first
  phoneDisplay: "+91 98765 43210", // PLACEHOLDER
  email: "hello@pigmentstudio.example", // PLACEHOLDER
  instagram: "https://instagram.com/pigmentstudio", // PLACEHOLDER
  facebook: "https://facebook.com/pigmentstudio", // PLACEHOLDER
  hq: {
    name: "Pigment Studio HQ & Colour Lab", // PLACEHOLDER
    address: "14 Kiln Road, Andheri East, Mumbai 400069, India", // PLACEHOLDER
    lat: 19.1136,
    lng: 72.8697,
  },
  hours: [
    { days: "Monday – Friday", time: "9:30 AM – 6:30 PM" },
    { days: "Saturday", time: "10:00 AM – 4:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
};

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailLink(subject: string, body?: string) {
  const query = new URLSearchParams({ subject, ...(body ? { body } : {}) });
  return `mailto:${site.email}?${query.toString()}`;
}

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/store-locator", label: "Store Locator" },
  { to: "/contact", label: "Contact" },
] as const;