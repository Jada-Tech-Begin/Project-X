import { createFileRoute } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineLocationMarker, HiOutlinePhone } from "react-icons/hi";
import { Blobs } from "@/components/Blobs";
import { SectionHeading } from "@/components/SectionHeading";
import { directionsLink, stores, type Store } from "@/data/stores";
import { site, waLink } from "@/data/site";

const StoreMap = lazy(() => import("@/components/StoreMap"));

const title = "Store Locator — Find a Pigment Studio Dealer";
const description =
  "Authorised Pigment Studio tinting counters across India. Browse the map, get directions, or call the counter nearest you.";

export const Route = createFileRoute("/store-locator")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: StoreLocatorPage,
});

function StoreLocatorPage() {
  const [active, setActive] = useState<Store | null>(null);
  const [query, setQuery] = useState("");

  const filtered = stores.filter((s) =>
    `${s.name} ${s.address}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <section className="relative overflow-hidden bg-warm-brown px-5 pt-32 pb-16 md:px-10 md:pt-40">
        <Blobs variant="dark" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Store locator"
            tone="dark"
            title="Eight counters, one master card"
            copy="Placeholder dealer data. Search by city or name, then get directions or call ahead to reserve a tint."
          />
        </div>
      </section>

      <section className="relative overflow-hidden bg-ivory px-5 py-14 md:px-10 md:py-20">
        <Blobs variant="light" />
        <div className="relative mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col gap-4">
            <label className="glass flex items-center gap-3 px-4 py-3">
              <HiOutlineLocationMarker className="h-5 w-5 shrink-0 text-rose" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by city or dealer name"
                aria-label="Search stores"
                className="w-full bg-transparent text-sm text-warm-brown placeholder:text-warm-brown/45 focus:outline-none"
              />
            </label>

            <ul className="flex max-h-[32rem] flex-col gap-3 overflow-y-auto pr-1">
              {filtered.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setActive(s)}
                    className={`focus-ring w-full rounded-2xl border p-5 text-left transition-colors ${
                      active?.id === s.id
                        ? "border-rose bg-rose/10"
                        : "border-warm-brown/12 bg-white/55 hover:bg-white/80"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden
                        className="mt-1 h-4 w-4 shrink-0 rounded-full"
                        style={{ background: s.type === "HQ" ? "#6E1E3D" : "#125C56" }}
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-warm-brown">{s.name}</p>
                        <p className="mt-0.5 text-sm text-warm-brown/65">{s.address}</p>
                        <p className="mt-1 text-xs text-warm-brown/50">{s.hours}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                      <a
                        href={directionsLink(s)}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="focus-ring rounded-full bg-warm-brown px-3.5 py-2 text-ivory"
                      >
                        Directions
                      </a>
                      <a
                        href={`tel:${s.phone.replace(/\s/g, "")}`}
                        onClick={(e) => e.stopPropagation()}
                        className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-warm-brown/20 px-3.5 py-2 text-warm-brown"
                      >
                        <HiOutlinePhone /> {s.phone}
                      </a>
                      <a
                        href={waLink(`Hi ${site.brand}, is ${s.name} stocking the full shade card?`)}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-3.5 py-2 text-warm-brown"
                      >
                        <FaWhatsapp /> Ask
                      </a>
                    </div>
                  </button>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className="glass p-6 text-sm text-warm-brown/70">
                  No dealers match “{query}”. Message us and we'll arrange delivery to your city.
                </li>
              )}
            </ul>
          </div>

          <div className="h-[26rem] overflow-hidden rounded-3xl border border-warm-brown/12 lg:h-full lg:min-h-[36rem]">
            <ClientOnly
              fallback={<div className="h-full w-full animate-pulse bg-warm-brown/10" />}
            >
              <Suspense fallback={<div className="h-full w-full animate-pulse bg-warm-brown/10" />}>
                <StoreMap active={active} onSelect={setActive} />
              </Suspense>
            </ClientOnly>
          </div>
        </div>
      </section>
    </>
  );
}