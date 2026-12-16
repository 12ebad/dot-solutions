export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const centered = align === "center";
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : "text-left"}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan shadow-[0_0_0_4px_rgba(27,160,176,0.06)]">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan" />
        </span>
        {eyebrow}
      </span>
      <h2 className="mt-5 text-balance text-3xl font-extrabold leading-[1.05] tracking-tight text-paper sm:text-4xl md:text-[3rem]">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-relaxed text-mist sm:text-[1.05rem] ${
            centered ? "mx-auto max-w-2xl" : "max-w-xl"
          }`}
        >
          {description}
        </p>
      )}
      {centered && (
        <span className="mx-auto mt-6 block h-px w-24 bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />
      )}
    </div>
  );
}
