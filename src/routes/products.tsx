import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineMail, HiX } from "react-icons/hi";
import { Blobs } from "@/components/Blobs";
import { ProductCard } from "@/components/ProductCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { categories, products, shades, type Product } from "@/data/products";
import { mailLink, site, waLink } from "@/data/site";

const title = "Paint Products & Finishes — Pigment Studio";
const description =
  "Interior emulsions, exterior systems, wood finishes, industrial enamels, waterproofing and primers — with a 1,842-shade colour explorer.";

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): { category?: string | undefined } => {
    const raw = search["category"];
    return { category: typeof raw === "string" ? raw : undefined };
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: ProductsPage,
});

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const enquiry = `Hi ${site.brand}, I'd like to enquire about ${product.name} (${product.finish}).`;
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-warm-brown/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="glass relative max-h-[90vh] w-full max-w-lg overflow-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="focus-ring absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/80 text-warm-brown"
        >
          <HiX />
        </button>
        <div className="h-32 w-full" style={{ background: product.swatch }} />
        <div className="p-6 md:p-8">
          <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-rose uppercase">
            {product.category}
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold text-warm-brown">{product.name}</h2>
          <p className="mt-1 text-sm text-warm-brown/60">{product.finish}</p>
          <p className="mt-4 text-sm leading-relaxed text-warm-brown/80">{product.detail}</p>
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-warm-brown/55">Coverage</dt>
              <dd className="font-medium text-warm-brown">{product.coverage}</dd>
            </div>
            <div>
              <dt className="text-warm-brown/55">Sheen</dt>
              <dd className="font-medium text-warm-brown">{product.sheen}</dd>
            </div>
          </dl>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a
              href={waLink(enquiry)}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-warm-brown"
            >
              <FaWhatsapp /> Enquire on WhatsApp
            </a>
            <a
              href={mailLink(`Enquiry: ${product.name}`, enquiry)}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-warm-brown/25 px-5 py-3 text-sm font-semibold text-warm-brown hover:bg-warm-brown/5"
            >
              <HiOutlineMail /> Email us
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ColourExplorer() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="section-pad relative overflow-hidden bg-warm-brown">
      <Blobs variant="dark" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Colour palette explorer"
          tone="dark"
          title="A wall of curated swatches"
          copy="A slice of the shade card — tap any chip for its name and code. Placeholder selection; the full library runs to 1,842 shades."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {shades.map((s) => {
            const isOpen = open === s.code;
            return (
              <button
                key={s.code}
                type="button"
                onClick={() => setOpen(isOpen ? null : s.code)}
                className="focus-ring group relative overflow-hidden rounded-2xl text-left transition-transform hover:-translate-y-1"
              >
                <span className="block h-24 w-full" style={{ background: s.hex }} />
                <span
                  className={`block bg-warm-brown/80 px-3 py-2.5 transition-all ${isOpen ? "opacity-100" : "opacity-70 group-hover:opacity-100"
                    }`}
                >
                  <span className="block text-sm font-medium text-ivory">{s.name}</span>
                  <span className="block text-xs text-champagne">
                    {s.code} · {s.hex.toUpperCase()}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProductsPage() {
  const { category } = Route.useSearch();
  const [active, setActive] = useState<string>(category ?? "All");
  const [selected, setSelected] = useState<Product | null>(null);

  const list = useMemo(
    () => (active === "All" ? products : products.filter((p) => p.category === active)),
    [active],
  );

  return (
    <>
      <section className="relative overflow-hidden bg-warm-brown px-5 pt-32 pb-16 md:px-10 md:pt-40">
        <Blobs variant="dark" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The catalogue"
            tone="dark"
            title="Systems for every surface in the building"
            copy="Placeholder product data — names, finishes and specifications are illustrative and easy to swap."
          />
        </div>
      </section>

      <div className="sticky top-14 z-40 border-y border-white/20 bg-ivory/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 md:px-10">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={`focus-ring shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${active === c
                  ? "bg-rose text-ivory"
                  : "border border-warm-brown/15 text-warm-brown/70 hover:bg-warm-brown/5"
                }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <section className="section-pad relative overflow-hidden bg-ivory">
        <Blobs variant="light" />
        <RevealGroup
          key={active}
          className="relative mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {list.map((p) => (
            <RevealItem key={p.id}>
              <ProductCard product={p} onOpen={setSelected} />
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="relative mx-auto mt-12 max-w-7xl">
          <p className="text-sm text-warm-brown/60">
            Need a spec sheet or bulk pricing?{" "}
            <a
              href={waLink(`Hi ${site.brand}, I need spec sheets and pricing.`)}
              target="_blank"
              rel="noreferrer"
              className="focus-ring font-semibold text-rose underline"
            >
              Message us on WhatsApp
            </a>
            .
          </p>
        </Reveal>
      </section>

      <ColourExplorer />

      <AnimatePresence>
        {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </>
  );
}