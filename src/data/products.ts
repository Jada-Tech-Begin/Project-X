/** PLACEHOLDER catalogue content — edit freely. */
export type Product = {
  id: string;
  name: string;
  category: string;
  swatch: string;
  finish: string;
  blurb: string;
  detail: string;
  coverage: string;
  sheen: string;
};

export const categories = [
  "Interior",
  "Exterior",
  "Wood Finishes",
  "Metal & Industrial",
  "Waterproofing",
  "Primers",
] as const;

export const products: Product[] = [
  {
    id: "velvet-lumen",
    name: "Velvet Lumen",
    category: "Interior",
    swatch: "#125C56",
    finish: "Ultra-matte emulsion",
    blurb: "A chalk-soft wall finish that swallows glare and deepens pigment.",
    detail:
      "Hand-ground pigment in a low-VOC acrylic binder. Scrub-resistant to 12,000 cycles and cures to a suede-like hand feel that hides trowel marks on plaster.",
    coverage: "140–160 sq ft / litre",
    sheen: "2–4% at 60°",
  },
  {
    id: "ochre-atelier",
    name: "Ochre Atelier",
    category: "Interior",
    swatch: "#C98A2C",
    finish: "Eggshell emulsion",
    blurb: "Warm, gallery-grade sheen built for living rooms that host.",
    detail:
      "A balanced eggshell with high opacity in two coats, formulated to keep saturated ochres from chalking under afternoon light.",
    coverage: "150–170 sq ft / litre",
    sheen: "10–15% at 60°",
  },
  {
    id: "maroon-reserve",
    name: "Maroon Reserve",
    category: "Interior",
    swatch: "#6E1E3D",
    finish: "Dead-flat lime wash",
    blurb: "Mineral lime wash with cloud-like tonal movement.",
    detail:
      "Slaked lime and earth pigment, applied in cross-hatched passes for depth. Breathable and naturally mould-inhibiting on masonry.",
    coverage: "110–130 sq ft / litre",
    sheen: "Dead flat",
  },
  {
    id: "monsoon-shield",
    name: "Monsoon Shield",
    category: "Exterior",
    swatch: "#1F4E4A",
    finish: "Elastomeric exterior",
    blurb: "Flexes with the wall; sheds ten monsoons without fading.",
    detail:
      "300% elongation at break bridges hairline cracks, with UV-stable inorganic pigment for a 10-year colour warranty class.",
    coverage: "90–110 sq ft / litre",
    sheen: "Low sheen",
  },
  {
    id: "terra-facade",
    name: "Terra Facade",
    category: "Exterior",
    swatch: "#B4713A",
    finish: "Textured masonry coat",
    blurb: "A fine-aggregate skin for facades that need grip and grain.",
    detail:
      "Quartz-loaded acrylic that levels minor render defects and resists algal bloom in humid coastal air.",
    coverage: "45–60 sq ft / litre",
    sheen: "Matte",
  },
  {
    id: "heartwood-oil",
    name: "Heartwood Oil",
    category: "Wood Finishes",
    swatch: "#7A4A25",
    finish: "Penetrating hardwax oil",
    blurb: "Feeds the grain instead of filming over it.",
    detail:
      "Blend of tung and carnauba that cures inside the timber, so scratches spot-repair without sanding the whole panel.",
    coverage: "300–360 sq ft / litre",
    sheen: "Natural satin",
  },
  {
    id: "clear-lacque",
    name: "Clear Lacque 30",
    category: "Wood Finishes",
    swatch: "#D9C7A6",
    finish: "Water-based PU lacquer",
    blurb: "Non-yellowing clarity over pale veneers and oak.",
    detail:
      "Two-component waterborne polyurethane with excellent block resistance for joinery, shutters and cabinetry.",
    coverage: "180–220 sq ft / litre",
    sheen: "30% satin",
  },
  {
    id: "ferro-guard",
    name: "Ferro Guard",
    category: "Metal & Industrial",
    swatch: "#3A4750",
    finish: "Direct-to-metal enamel",
    blurb: "One product, primer through topcoat, on clean steel.",
    detail:
      "Zinc-phosphate inhibited alkyd-urethane rated to 1,000 hours salt spray for railings, grilles and plant equipment.",
    coverage: "120–140 sq ft / litre",
    sheen: "Semi-gloss",
  },
  {
    id: "epoxy-floorworks",
    name: "Floorworks Epoxy",
    category: "Metal & Industrial",
    swatch: "#5B6B5F",
    finish: "Self-levelling epoxy",
    blurb: "A seamless, forklift-proof floor with a soft light bounce.",
    detail:
      "Solvent-free two-pack epoxy at 2mm build, chemical-resistant and dust-free for workshops and showrooms.",
    coverage: "Application-specific",
    sheen: "Gloss",
  },
  {
    id: "aqua-barrier",
    name: "Aqua Barrier",
    category: "Waterproofing",
    swatch: "#2C5D7C",
    finish: "Cementitious membrane",
    blurb: "Negative-side sealing for terraces, sunken slabs and tanks.",
    detail:
      "Two-component polymer-modified slurry that resists 5-bar hydrostatic pressure and takes tile adhesive directly.",
    coverage: "18–22 sq ft / kg",
    sheen: "Matte",
  },
  {
    id: "roof-cool",
    name: "Roof Cool White",
    category: "Waterproofing",
    swatch: "#EDEAE2",
    finish: "Reflective roof coating",
    blurb: "Drops roof-surface heat while sealing the deck.",
    detail:
      "88% solar reflectance with fibre reinforcement across joints, cutting top-floor temperatures measurably in summer.",
    coverage: "40–55 sq ft / litre",
    sheen: "Matte",
  },
  {
    id: "bond-prime",
    name: "Bond Prime",
    category: "Primers",
    swatch: "#CFCabc",
    finish: "Universal bonding primer",
    blurb: "Grips glossy tile, laminate and old enamel without sanding.",
    detail:
      "Water-based acrylic hybrid with adhesion promoters; recoat in 2 hours with any Pigment Studio topcoat.",
    coverage: "160–180 sq ft / litre",
    sheen: "Matte",
  },
  {
    id: "alkali-block",
    name: "Alkali Block",
    category: "Primers",
    swatch: "#E3DED2",
    finish: "Masonry sealer",
    blurb: "Stops fresh plaster from bleaching your topcoat.",
    detail:
      "Deep-penetrating alkali-resistant sealer that stabilises chalky substrates and evens out porosity before colour.",
    coverage: "170–200 sq ft / litre",
    sheen: "Matte",
  },
];

export const collections = [
  {
    name: "Interior Emulsions",
    category: "Interior",
    swatch: "#125C56",
    copy: "Ultra-matte to eggshell walls, mixed to order in 1,842 shades.",
  },
  {
    name: "Exterior Systems",
    category: "Exterior",
    swatch: "#B4713A",
    copy: "Elastomeric and textured coats built for monsoon and sun.",
  },
  {
    name: "Wood & Joinery",
    category: "Wood Finishes",
    swatch: "#7A4A25",
    copy: "Hardwax oils and clear lacquers that keep grain visible.",
  },
  {
    name: "Protective Coats",
    category: "Metal & Industrial",
    swatch: "#3A4750",
    copy: "Direct-to-metal enamels and seamless epoxy floors.",
  },
] as const;

/** PLACEHOLDER shade card. */
export const shades = [
  { name: "Bone White", code: "PS 01", hex: "#F7F4EF" },
  { name: "Lime Plaster", code: "PS 04", hex: "#E7E0D2" },
  { name: "Raw Linen", code: "PS 08", hex: "#D8CBB4" },
  { name: "Burnt Ochre", code: "PS 12", hex: "#C98A2C" },
  { name: "Kiln Clay", code: "PS 16", hex: "#B4713A" },
  { name: "Cocoa Husk", code: "PS 21", hex: "#7A4A25" },
  { name: "Wine Maroon", code: "PS 27", hex: "#6E1E3D" },
  { name: "Dried Rose", code: "PS 30", hex: "#A9636B" },
  { name: "Pigment Teal", code: "PS 34", hex: "#125C56" },
  { name: "Verdigris", code: "PS 38", hex: "#5B8B7E" },
  { name: "Indigo Slate", code: "PS 42", hex: "#2C5D7C" },
  { name: "Graphite Ink", code: "PS 47", hex: "#3A4750" },
  { name: "Olive Kiln", code: "PS 51", hex: "#5B6B5F" },
  { name: "Espresso Ink", code: "PS 58", hex: "#1B1815" },
];

/** PLACEHOLDER testimonials. */
export const testimonials = [
  {
    quote:
      "We repainted a 40-flat facade in Velvet Lumen and Monsoon Shield. Three monsoons later the colour hasn't shifted a shade.",
    name: "Rhea Kulkarni",
    role: "Principal Architect, Studio Kalash",
  },
  {
    quote:
      "The colour lab matched a 1930s heritage green from a paint chip the size of a stamp. Nobody else came close.",
    name: "Imran Sheikh",
    role: "Conservation Consultant",
  },
  {
    quote:
      "As a dealer, the margin is good but the returns are what matter — customers simply don't come back unhappy.",
    name: "Deepa Nair",
    role: "Authorised Dealer, Kochi",
  },
  {
    quote:
      "Heartwood Oil on reclaimed teak is the finish we now specify by default across every residential project.",
    name: "Aditya Rao",
    role: "Interior Designer, Rao & Partners",
  },
];