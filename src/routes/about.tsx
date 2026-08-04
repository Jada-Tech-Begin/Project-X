import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { FaLeaf, FaFlask, FaHandshake, FaCertificate } from "react-icons/fa";
import aboutFactory from "@/assets/about-factory.jpg";
import { Blobs } from "@/components/Blobs";
import { Brushstroke } from "@/components/Brushstroke";
import { RevealGroup, RevealItem } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const title = "About Pigment Studio — Colour Craft & Quality Standards";
const description =
  "How we mill pigment, match shades in our colour lab, and hold every batch to the same master card before it earns a label.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: FaFlask,
    title: "Formulated in-house",
    copy: "Binders, dispersants and pigment loads are developed in our own lab, not bought as a pre-mixed base.",
  },
  {
    icon: FaCertificate,
    title: "Batch-traceable",
    copy: "Every tin carries a batch code tied to its draw-down card, kept on file for the life of the product.",
  },
  {
    icon: FaLeaf,
    title: "Low-VOC by default",
    copy: "Water-based across the interior range, with APEO-free surfactants and no added lead or mercury.",
  },
  {
    icon: FaHandshake,
    title: "Dealer-first",
    copy: "We train and equip every authorised counter to tint to master, so colour never drifts by city.",
  },
];

function ParallaxImage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className="relative h-[60vh] overflow-hidden md:h-[72vh]">
      <motion.img
        src={aboutFactory}
        alt="A technician checking a colour draw-down card beside stainless tinting vats"
        width={1200}
        height={1408}
        loading="lazy"
        style={{ y }}
        className="absolute inset-0 h-[118%] w-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-warm-brown/45" />
      <div className="relative flex h-full items-end px-5 pb-10 md:px-10 md:pb-14">
        <p className="glass-dark max-w-md p-6 text-sm leading-relaxed text-ivory/85">
          Our Mumbai plant runs bead mills for pigment dispersion and a colour lab that holds
          physical masters for the whole shade card.
        </p>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-warm-brown px-5 pt-32 pb-20 md:px-10 md:pt-40">
        <Blobs variant="dark" />
        <div className="relative mx-auto max-w-4xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
            Our story
          </p>
          <h1 className="mt-5 text-[2.25rem] leading-[1.08] font-semibold text-ivory md:text-[3.5rem]">
            “We started because a client asked for a green we couldn't buy anywhere.”
          </h1>
          <Brushstroke className="mt-8 text-champagne/70" />
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ivory/75 md:text-lg">
            Placeholder brand story. Pigment Studio began as a two-person tinting bench serving
            restoration architects who kept hitting the limits of off-the-shelf colour. Matching one
            impossible green turned into a pigment library, then a binder lab, then a plant. The
            brief has not changed since: make the colour exactly right, then make it last.
          </p>
        </div>
      </section>

      <ParallaxImage />

      <section className="section-pad relative overflow-hidden bg-ivory">
        <Blobs variant="light" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What we hold to"
            title="Standards that survive a site visit"
            copy="Certifications listed here are placeholders — swap in the real marks your plant holds."
          />
          <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <RevealItem key={v.title}>
                <div className="glass h-full p-6">
                  <v.icon className="h-7 w-7 text-rose" />
                  <h3 className="mt-4 text-lg font-semibold text-warm-brown">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-warm-brown/70">{v.copy}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className="glass mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 p-6 text-sm text-warm-brown/70">
            <span className="font-semibold text-warm-brown">Placeholder certifications:</span>
            <span>ISO 9001 quality systems</span>
            <span>Green-label low-VOC rating</span>
            <span>Lead-free declaration</span>
          </div>

          <p className="mt-10 text-base text-warm-brown/70">
            Want the technical dossier?{" "}
            <Link to="/contact" className="focus-ring font-semibold text-rose underline">
              Get in touch
            </Link>{" "}
            and we'll send the full spec pack.
          </p>
        </div>
      </section>
    </>
  );
}