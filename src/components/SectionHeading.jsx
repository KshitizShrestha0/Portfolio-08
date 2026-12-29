
function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  const alignment =
    align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`mb-12 max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#824C30]">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#1E293B] sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-7 text-[#52607A]">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
