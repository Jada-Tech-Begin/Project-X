import { FaWhatsapp } from "react-icons/fa";
import { site, waLink } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink(`Hi ${site.brand}, I'd like a quote for my project.`)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="focus-ring fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-warm-brown shadow-xl transition-transform hover:scale-110"
    >
      <span
        aria-hidden
        className="absolute inset-0 animate-ping rounded-full bg-whatsapp/50"
        style={{ animationDuration: "2.4s" }}
      />
      <FaWhatsapp className="relative h-7 w-7" />
    </a>
  );
}