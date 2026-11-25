import Rich from "./Rich";

export default function Prose({ paragraphs, lead = true }) {
  return paragraphs.map((text, i) => (
    <p
      key={i}
      className={`mb-[22px] max-w-[640px] last:mb-0 ${lead && i === 0 ? "text-[19px] leading-[1.55] text-soft md:text-[22px]" : "text-[17px] leading-[1.7] text-muted md:text-[18px]"}`}
    >
      <Rich text={text} />
    </p>
  ));
}
