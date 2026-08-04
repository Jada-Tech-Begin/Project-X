export function SectionHeading({
  eyebrow,
  title,
  copy,
  tone = "light",
  align = "left",
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
}) {
  const dark = tone === "dark";
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`text-xs font-semibold tracking-[0.2em] uppercase ${
          dark ? "text-champagne" : "text-rose"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-[2rem] leading-[1.1] font-semibold md:text-[2.5rem] ${
          dark ? "text-ivory" : "text-warm-brown"
        }`}
      >
        {title}
      </h2>
      {copy && (
        <p
          className={`mt-4 text-base leading-relaxed md:text-[1.0625rem] ${
            dark ? "text-ivory/75" : "text-warm-brown/70"
          }`}
        >
          {copy}
        </p>
      )}
    </div>
  );
}