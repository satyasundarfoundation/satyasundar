
interface SectionTitleProps {
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
}

export default function SectionTitle({
  title,
  description,
  align = "center",
  className = "",
  id,
}: SectionTitleProps) {
  return (
    <div
      className={`
        ${align === "center" ? "text-center" : "text-left"}
        ${className}
      `}
    >
      <h2
        id={id}
        className="
          font-serif text-3xl font-bold
          leading-tight text-foreground
          sm:text-4xl lg:text-5xl
        "
      >
        {title}
      </h2>

      {description && (
        <p
          className={`
            mt-4 max-w-2xl text-base
            leading-relaxed text-muted
            sm:text-lg
            ${align === "center" ? "mx-auto" : ""}
          `}
        >
          {description}
        </p>
      )}
    </div>
  );
}
