import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
import { Blobs } from "@/components/Blobs";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { mailLink, site, waLink } from "@/data/site";

const title = "Contact Pigment Studio — Quotes, Samples & Colour Advice";
const description =
  "Reach the Pigment Studio colour team by WhatsApp, email or phone for quotes, sample pots and shade matching.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", area: "", message: "" });

  const body = [
    `Name: ${form.name || "—"}`,
    `Phone: ${form.phone || "—"}`,
    `Project / area: ${form.area || "—"}`,
    "",
    form.message || "—",
  ].join("\n");

  const field =
    "mt-1.5 w-full rounded-xl border border-warm-brown/15 bg-white/70 px-4 py-3 text-sm text-warm-brown placeholder:text-warm-brown/40 focus:border-rose focus:outline-none";

  return (
    <>
      <section className="relative overflow-hidden bg-warm-brown px-5 pt-32 pb-16 md:px-10 md:pt-40">
        <Blobs variant="dark" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Contact"
            tone="dark"
            title="Tell us about the surface"
            copy="Fastest route is WhatsApp — send a photo and we'll come back with a shade and a system."
          />
        </div>
      </section>

      <section className="relative overflow-hidden bg-ivory px-5 py-14 md:px-10 md:py-20">
        <Blobs variant="light" />
        <div className="relative mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <form
              className="glass p-6 md:p-8"
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = mailLink(
                  `Enquiry from ${form.name || "website"}`,
                  body,
                );
              }}
            >
              <h2 className="text-xl font-semibold text-warm-brown">Send an enquiry</h2>
              <p className="mt-1.5 text-sm text-warm-brown/65">
                This opens your email app with the details filled in — nothing is stored on our
                site.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-warm-brown">
                  Name
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className={field}
                  />
                </label>
                <label className="block text-sm font-medium text-warm-brown">
                  Phone
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 …"
                    className={field}
                  />
                </label>
              </div>
              <label className="mt-4 block text-sm font-medium text-warm-brown">
                Project / area to paint
                <input
                  value={form.area}
                  onChange={(e) => setForm({ ...form, area: e.target.value })}
                  placeholder="e.g. 3BHK interiors, ~1,400 sq ft"
                  className={field}
                />
              </label>
              <label className="mt-4 block text-sm font-medium text-warm-brown">
                Message
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Surface condition, shades you're considering, timeline…"
                  className={field}
                />
              </label>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <button
                  type="submit"
                  className="focus-ring inline-flex items-center gap-2 rounded-full bg-warm-brown px-6 py-3.5 text-sm font-semibold text-ivory transition-transform hover:scale-[1.02]"
                >
                  <HiOutlineMail /> Send by email
                </button>
                <a
                  href={waLink(`Hi ${site.brand},\n\n${body}`)}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-warm-brown transition-transform hover:scale-[1.02]"
                >
                  <FaWhatsapp /> Send on WhatsApp
                </a>
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-4">
            <a
              href={waLink(`Hi ${site.brand}, I'd like some colour advice.`)}
              target="_blank"
              rel="noreferrer"
              className="glass focus-ring flex items-start gap-4 p-6 transition-transform hover:-translate-y-1"
            >
              <FaWhatsapp className="mt-0.5 h-6 w-6 text-rose" />
              <span>
                <span className="block font-semibold text-warm-brown">WhatsApp</span>
                <span className="block text-sm text-warm-brown/65">{site.phoneDisplay}</span>
              </span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="glass focus-ring flex items-start gap-4 p-6 transition-transform hover:-translate-y-1"
            >
              <HiOutlineMail className="mt-0.5 h-6 w-6 text-rose" />
              <span>
                <span className="block font-semibold text-warm-brown">Email</span>
                <span className="block text-sm text-warm-brown/65">{site.email}</span>
              </span>
            </a>
            <a
              href={`tel:${site.phoneDisplay.replace(/\s/g, "")}`}
              className="glass focus-ring flex items-start gap-4 p-6 transition-transform hover:-translate-y-1"
            >
              <HiOutlinePhone className="mt-0.5 h-6 w-6 text-rose" />
              <span>
                <span className="block font-semibold text-warm-brown">Call the colour desk</span>
                <span className="block text-sm text-warm-brown/65">{site.phoneDisplay}</span>
              </span>
            </a>
            <div className="glass flex items-start gap-4 p-6">
              <HiOutlineLocationMarker className="mt-0.5 h-6 w-6 text-rose" />
              <span>
                <span className="block font-semibold text-warm-brown">Studio & colour lab</span>
                <span className="block text-sm text-warm-brown/65">{site.hq.address}</span>
                <span className="mt-1 block text-xs text-warm-brown/50">
                  {site.hours.map((h) => `${h.days} ${h.time}`).join(" · ")}
                </span>
              </span>
            </div>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="glass focus-ring flex items-start gap-4 p-6 transition-transform hover:-translate-y-1"
            >
              <FaInstagram className="mt-0.5 h-6 w-6 text-rose" />
              <span>
                <span className="block font-semibold text-warm-brown">Instagram</span>
                <span className="block text-sm text-warm-brown/65">See finished walls</span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}