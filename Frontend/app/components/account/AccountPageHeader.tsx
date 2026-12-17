/**
 * Consistent page heading block for account pages:
 * heading (h1) + supporting description.
 */
export default function AccountPageHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div>
      <h1 className="text-2xl leading-tight text-text-primary sm:text-[28px]">
        {title}
      </h1>
      {description && (
        <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-text-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
