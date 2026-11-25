import Link from "next/link";

export default function Button({ primary, href = "#", children }) {
  const style = primary
    ? "border-accent bg-accent font-semibold text-black"
    : "border-line-strong font-medium text-fg";
  const external = href.startsWith("http");

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`inline-flex items-center justify-center gap-2.5 border px-6 py-[15px] text-[15px] md:justify-start ${style}`}
    >
      {children}
    </Link>
  );
}
