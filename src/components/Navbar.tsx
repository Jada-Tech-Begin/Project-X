import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { HiMenuAlt4, HiX } from "react-icons/hi";
import { navLinks, site, waLink } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/15 bg-warm-brown/70 py-2 backdrop-blur-md"
          : "border-b border-transparent py-4"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center gap-4 px-5 md:px-10">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="focus-ring flex min-w-0 items-center gap-2.5"
        >
          <span className="flex h-8 w-8 shrink-0 overflow-hidden rounded-md ring-1 ring-white/40">
            <span className="h-full w-1/3" style={{ background: "#125C56" }} />
            <span className="h-full w-1/3" style={{ background: "#C98A2C" }} />
            <span className="h-full w-1/3" style={{ background: "#6E1E3D" }} />
          </span>
          <span className="truncate font-display text-lg font-semibold tracking-tight text-ivory">
            {site.brand}
          </span>
        </Link>

        <div className="ml-auto hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "text-champagne" }}
              inactiveProps={{ className: "text-ivory/75 hover:text-ivory" }}
              className="focus-ring rounded-full px-3.5 py-2 text-sm font-medium transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <a
          href={waLink(`Hi ${site.brand}, I'd like to know more about your paints.`)}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="focus-ring ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-whatsapp/90 text-warm-brown transition-transform hover:scale-105 lg:ml-2"
        >
          <FaWhatsapp className="h-5 w-5" />
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="focus-ring flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-ivory lg:hidden"
        >
          {open ? <HiX className="h-5 w-5" /> : <HiMenuAlt4 className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-50 w-[78%] max-w-xs border-l border-white/15 bg-warm-brown/80 px-6 pt-24 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: l.to === "/" }}
                  activeProps={{ className: "text-champagne" }}
                  inactiveProps={{ className: "text-ivory/80" }}
                  className="focus-ring border-b border-white/10 py-4 font-display text-2xl"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}