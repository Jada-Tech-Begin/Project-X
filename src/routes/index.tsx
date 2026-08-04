import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useScroll, useTransform } from "motion/react";
import { FaWhatsapp, FaLeaf, FaPalette, FaShieldAlt, FaBrush } from "react-icons/fa";
import { HiArrowRight, HiOutlineLocationMarker } from "react-icons/hi";
import heroWall from "@/assets/hero-wall.jpg";
import craftPigment from "@/assets/craft-pigment.jpg";
import { Blobs } from "@/components/Blobs";
import { Brushstroke } from "@/components/Brushstroke";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { collections, testimonials } from "@/data/products";
import { site, waLink } from "@/data/site";

const StoreMap = lazy(() => import("@/components/StoreMap"));

const title = "Pigment Studio — Premium Paints, Finishes & Colour Craft";
const description =
  "Hand-ground pigment, lab-matched shades and protective coatings for interiors, facades, wood and metal. Get a quote on WhatsApp in minutes.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

const reasons = [
  {
    icon: FaShieldAlt,
    title: "Built to outlast",
    copy: "Elastomeric exteriors and 12,000-cycle scrub ratings, tested through full monsoon seasons.",
  },
  {
    icon: FaBrush,
    title: "Finish you can feel",
    copy: "Fine-milled pigment lays down flat and even — no lap marks, no patchy second coat.",
  },
  {
    icon: FaLeaf,
    title: "Low-VOC formulas",
    copy: "Water-based systems with near-zero odour, safe to occupy the same evening.",
  },
  {
    icon: FaPalette,
    title: "1,842 shades",
    copy: "Our colour lab matches anything you bring in, down to a stamp-sized heritage chip.",
  },
];

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-warm-brown">
      <motion.img
        src={heroWall}
        alt="A room painted in deep pigment teal with raking afternoon light"
        width={1600}
        height={1200}
        style={{ y }}
        className="absolute inset-0 h-[115%] w-full object-cover opacity-40"
      />
      <div aria-hidden className="absolute inset-0 bg-warm-brown/55" />
      <Blobs variant="dark" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-20 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass-dark max-w-2xl p-8 md:p-11"
        >
          <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
            {site.tagline}
          </p>
          <h1 className="mt-4 text-[2.25rem] leading-[1.05] font-semibold text-ivory md:text-[4.25rem]">
            Color, Crafted for Every Wall
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-ivory/80 md:text-lg">
            Pigment ground by hand, binders engineered in our own lab, and a shade card deep enough
            that you never have to settle for close enough.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/products"
              search={{ category: undefined }}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3.5 text-sm font-semibold text-warm-brown transition-transform hover:scale-[1.03]"
            >
              Explore Products <HiArrowRight />
            </Link>
            <a
              href={waLink(`Hi ${site.brand}, I'd like a quote for my project.`)}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-warm-brown transition-transform hover:scale-[1.03]"
            >
              <FaWhatsapp className="h-4 w-4" /> Get a Quote
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Collections() {
  const [emblaRef] = useEmblaCarousel({ align: "start", dragFree: true });

  return (
    <section className="section-pad relative overflow-hidden bg-warm-brown">
      <Blobs variant="dark" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Collections"
          tone="dark"
          title="Four systems, one colour language"
          copy="Every range shares the same pigment library, so a shade reads identically on plaster, timber or steel."
        />
        <div className="mt-10 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {collections.map((c) => (
              <Link
                key={c.name}
                to="/products"
                search={{ category: c.category }}
                className="glass-dark focus-ring group relative min-w-[78%] shrink-0 overflow-hidden p-6 transition-transform hover:-translate-y-1.5 sm:min-w-[46%] lg:min-w-[23%]"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ background: c.swatch }}
                />
                <div
                  className="h-24 w-full rounded-xl transition-transform duration-500 group-hover:scale-[1.04]"
                  style={{ background: c.swatch }}
                />
                <h3 className="mt-5 text-xl font-semibold text-ivory">{c.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/70">{c.copy}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-champagne">
                  View range <HiArrowRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true });
  const [index, setIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (embla) setIndex(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    embla.on("select", onSelect);
    onSelect();
  }, [embla, onSelect]);

  return (
    <section className="section-pad relative overflow-hidden bg-ivory">
      <Blobs variant="light" />
      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="In their words"
          title="Specified by architects, stocked by dealers"
          align="center"
        />
        <div className="mt-10 overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t) => (
              <figure key={t.name} className="min-w-full px-1">
                <div className="glass p-8 text-center md:p-12">
                  <blockquote className="text-xl leading-snug text-warm-brown md:text-2xl">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-sm text-warm-brown/65">
                    <span className="font-semibold text-warm-brown">{t.name}</span> · {t.role}
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => embla?.scrollTo(i)}
              className={`focus-ring h-2 rounded-full transition-all ${
                i === index ? "w-8 bg-rose" : "w-2 bg-warm-brown/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />

      <section className="section-pad relative overflow-hidden bg-ivory">
        <Blobs variant="light" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why Pigment Studio"
            title="A premium paint is mostly what you can't see"
            copy="Binder chemistry, pigment load and milling time decide whether a wall still looks right in year seven."
          />
          <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <RevealItem key={r.title}>
                <div className="glass h-full p-6">
                  <r.icon className="h-7 w-7 text-rose" />
                  <h3 className="mt-4 text-lg font-semibold text-warm-brown">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-warm-brown/70">{r.copy}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <Collections />

      <section className="section-pad relative overflow-hidden bg-ivory">
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <img
              src={craftPigment}
              alt="Raw ochre and maroon pigment being weighed and hand-ground in the colour lab"
              width={1408}
              height={1008}
              loading="lazy"
              className="w-full rounded-3xl object-cover shadow-xl"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="Craftsmanship"
              title="Pigment first, marketing later"
              copy="Every batch is milled until the particle draw-down reads clean under a glass, then hand-checked against a master card before it is allowed a label."
            />
            <Brushstroke className="mt-8 text-rose/70" />
            <p className="mt-6 max-w-xl text-base leading-relaxed text-warm-brown/70">
              Our colour lab keeps physical masters for all 1,842 shades. When a dealer 900km away
              tints a litre, it matches the one we poured here — the same reason conservation
              architects keep bringing us impossible heritage greens.
            </p>
          </Reveal>
        </div>
      </section>

      <Testimonials />

      <section className="section-pad bg-warm-brown">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Dealer network"
              tone="dark"
              title="Colour, mixed close to home"
              copy="Eight authorised counters across India tint to the same master cards we keep in Mumbai."
            />
            <Link
              to="/store-locator"
              className="focus-ring mt-8 inline-flex items-center gap-2 rounded-full bg-champagne px-6 py-3.5 text-sm font-semibold text-warm-brown transition-transform hover:scale-[1.03]"
            >
              <HiOutlineLocationMarker /> Find a store near you
            </Link>
          </div>
          <div className="h-72 overflow-hidden rounded-3xl border border-white/15 md:h-80">
            <ClientOnly fallback={<div className="h-full w-full animate-pulse bg-white/10" />}>
              <Suspense fallback={<div className="h-full w-full animate-pulse bg-white/10" />}>
                <StoreMap interactive={false} />
              </Suspense>
            </ClientOnly>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-sage px-5 py-20 text-center md:px-10">
        <div className="relative mx-auto max-w-3xl">
          <h2 className="text-[2rem] leading-tight font-semibold text-ivory md:text-[2.75rem]">
            Send us your wall. We'll send back a shade.
          </h2>
          <p className="mt-4 text-base text-ivory/80">
            Share a photo on WhatsApp and our colour team will suggest a palette and a system for
            your substrate — no charge, no obligation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={waLink(`Hi ${site.brand}, here's a photo of my wall — what shade would you suggest?`)}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-warm-brown"
            >
              <FaWhatsapp /> Chat on WhatsApp
            </a>
            <Link
              to="/contact"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-ivory/40 px-6 py-3.5 text-sm font-semibold text-ivory hover:bg-ivory/10"
            >
              Other ways to reach us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
