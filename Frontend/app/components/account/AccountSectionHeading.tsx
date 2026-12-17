/**
 * Section heading used across account pages (reference style:
 * sentence-case, semibold — e.g. "Personal details").
 */
export default function AccountSectionHeading({
  id,
  title,
  className = "",
}: {
  id?: string;
  title: string;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`text-base font-semibold text-text-primary ${className}`}
    >
      {title}
    </h2>
  );
}
