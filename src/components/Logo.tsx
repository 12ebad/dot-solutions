import Link from "next/link";

export default function Logo({
  className = "",
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      aria-label="DOT Solutions home"
      onClick={onClick}
      className={`group inline-flex items-center gap-2 ${className}`}
      data-cursor="hover"
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-cyan/30 bg-navy-deep shadow-glow-sm transition-transform duration-500 group-hover:rotate-[18deg]">
        <span className="h-3.5 w-3.5 rounded-full bg-cyan shadow-[0_0_14px_rgba(34,211,238,0.9)]" />
        <span className="absolute inset-0 rounded-xl border border-cyan/20" />
      </span>
      <span className="font-sans text-lg font-extrabold leading-none tracking-tight">
        <span className="text-paper">DOT</span>{" "}
        <span className="text-cyan">SOLUTIONS</span>
      </span>
    </Link>
  );
}
