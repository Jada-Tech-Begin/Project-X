/** PLACEHOLDER dealer network — replace with real store data. */
export type Store = {
  id: string;
  name: string;
  type: "HQ" | "Dealer";
  address: string;
  phone: string;
  hours: string;
  lat: number;
  lng: number;
};

export const stores: Store[] = [
  {
    id: "hq-mumbai",
    name: "Pigment Studio HQ & Colour Lab",
    type: "HQ",
    address: "14 Kiln Road, Andheri East, Mumbai 400069",
    phone: "+91 98765 43210",
    hours: "Mon–Sat, 9:30 AM – 6:30 PM",
    lat: 19.1136,
    lng: 72.8697,
  },
  {
    id: "dealer-bandra",
    name: "Sawant Paint House",
    type: "Dealer",
    address: "Shop 3, Hill Road, Bandra West, Mumbai 400050",
    phone: "+91 98200 11223",
    hours: "Mon–Sun, 10:00 AM – 8:00 PM",
    lat: 19.0596,
    lng: 72.8295,
  },
  {
    id: "dealer-pune",
    name: "Deccan Colour Depot",
    type: "Dealer",
    address: "42 Fergusson College Road, Shivajinagar, Pune 411005",
    phone: "+91 98220 44556",
    hours: "Mon–Sat, 9:00 AM – 7:30 PM",
    lat: 18.5236,
    lng: 73.8478,
  },
  {
    id: "dealer-ahmedabad",
    name: "Sabarmati Finishes",
    type: "Dealer",
    address: "Plot 8, CG Road, Navrangpura, Ahmedabad 380009",
    phone: "+91 99250 77889",
    hours: "Mon–Sat, 10:00 AM – 8:00 PM",
    lat: 23.0301,
    lng: 72.5615,
  },
  {
    id: "dealer-bengaluru",
    name: "Cubbon Surface Co.",
    type: "Dealer",
    address: "27 Infantry Road, Shivajinagar, Bengaluru 560001",
    phone: "+91 98450 33221",
    hours: "Mon–Sun, 9:30 AM – 8:00 PM",
    lat: 12.9832,
    lng: 77.5983,
  },
  {
    id: "dealer-kochi",
    name: "Nair Paints & Hardware",
    type: "Dealer",
    address: "MG Road, Ravipuram, Kochi 682015",
    phone: "+91 98470 66554",
    hours: "Mon–Sat, 9:00 AM – 7:00 PM",
    lat: 9.9674,
    lng: 76.2854,
  },
  {
    id: "dealer-jaipur",
    name: "Pink City Coatings",
    type: "Dealer",
    address: "C-Scheme, Ashok Marg, Jaipur 302001",
    phone: "+91 99280 22110",
    hours: "Mon–Sat, 10:00 AM – 7:30 PM",
    lat: 26.9124,
    lng: 75.8087,
  },
  {
    id: "dealer-delhi",
    name: "Capital Pigment Works",
    type: "Dealer",
    address: "12 Netaji Subhash Marg, Daryaganj, New Delhi 110002",
    phone: "+91 98110 55443",
    hours: "Mon–Sat, 9:30 AM – 7:00 PM",
    lat: 28.6448,
    lng: 77.2422,
  },
];

export function directionsLink(store: Store) {
  return `https://www.google.com/maps/dir/?api=1&destination=${store.lat},${store.lng}`;
}