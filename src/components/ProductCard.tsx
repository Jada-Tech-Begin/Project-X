import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import type { Product } from "@/data/products";
import { mailLink, site, waLink } from "@/data/site";

export function ProductCard({
  product,
  onOpen,
}: {
  product: Product;
  onOpen: (p: Product) => void;
}) {
  const enquiry = `Hi ${site.brand}, I'd like to enquire about ${product.name} (${product.finish}).`;

  return (
    <article className="group glass focus-ring relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
      <button
        type="button"
        onClick={() => onOpen(product)}
        className="focus-ring block w-full text-left"
        aria-label={`View details for ${product.name}`}
      >
        <div
          className="h-40 w-full transition-transform duration-500 group-hover:scale-[1.03]"
          style={{ background: product.swatch }}
        />
        <div className="p-5">
          <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-rose uppercase">
            {product.category}
          </p>
          <h3 className="mt-1.5 text-xl font-semibold text-warm-brown">{product.name}</h3>
          <p className="mt-0.5 text-sm text-warm-brown/60">{product.finish}</p>
          <p className="mt-3 text-sm leading-relaxed text-warm-brown/75">{product.blurb}</p>
        </div>
      </button>

      <div className="flex gap-2 px-5 pb-5 opacity-100 transition-opacity duration-300 md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100">
        <a
          href={waLink(enquiry)}
          target="_blank"
          rel="noreferrer"
          className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-sm font-semibold text-warm-brown"
        >
          <FaWhatsapp /> Enquire on WhatsApp
        </a>
        <a
          href={mailLink(`Enquiry: ${product.name}`, enquiry)}
          aria-label={`Email us about ${product.name}`}
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-warm-brown/20 text-warm-brown transition-colors hover:bg-warm-brown/5"
        >
          <HiOutlineMail />
        </a>
      </div>

      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-1.5"
        style={{ background: product.swatch }}
      />
    </article>
  );
}