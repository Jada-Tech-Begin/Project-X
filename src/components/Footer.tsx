import { Link } from "@tanstack/react-router";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { navLinks, site, mailLink, waLink } from "@/data/site";
import { Brushstroke } from "./Brushstroke";

export function Footer() {
  return (
    <footer className="relative bg-warm-brown text-ivory/80">
      <Brushstroke className="text-champagne/60" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 md:px-10">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 overflow-hidden rounded-md ring-1 ring-white/30">
              <span className="h-full w-1/3" style={{ background: "#125C56" }} />
              <span className="h-full w-1/3" style={{ background: "#C98A2C" }} />
              <span className="h-full w-1/3" style={{ background: "#6E1E3D" }} />
            </span>
            <span className="font-display text-lg font-semibold text-ivory">{site.brand}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            {site.tagline}. Hand-ground pigment, lab-matched shades and a dealer network built on
            repeat work.
          </p>
          <div className="mt-5 flex gap-2.5">
            <a
              href={waLink(`Hi ${site.brand}, I have an enquiry.`)}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
            >
              <FaWhatsapp />
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
            >
              <FaInstagram />
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
            >
              <FaFacebookF />
            </a>
            <a
              href={mailLink(`Enquiry for ${site.brand}`)}
              aria-label="Email"
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
            >
              <HiOutlineMail />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-champagne uppercase">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="focus-ring transition-colors hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-champagne uppercase">
            Visit us
          </h2>
          <p className="mt-4 text-sm leading-relaxed">{site.hq.address}</p>
          <p className="mt-3 text-sm">
            <a href={`tel:${site.whatsapp}`} className="focus-ring hover:text-ivory">
              {site.phoneDisplay}
            </a>
          </p>
          <p className="text-sm">
            <a href={mailLink("Website enquiry")} className="focus-ring hover:text-ivory">
              {site.email}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-ivory/55 md:px-10">
        © {new Date().getFullYear()} {site.brand}. All content on this site is placeholder
        material for demonstration.
      </div>
    </footer>
  );
}