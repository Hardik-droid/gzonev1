export default function Card({
  children,
  variant = "default",
  padding = "md",
  borderStyle = "default",
  hover = true,
  onClick,
}) {
  const variants = {
    default: "bg-bg-surface",
    elevated: "bg-bg-elevated",
    glass: "glass-surface",
  };

  const paddings = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-12",
  };

  const borders = {
    default: "border border-border-dark",
    light: "border border-border-light",
    none: "",
  };

  const baseClasses = "card rounded-card";
  const variantClasses = variants[variant] || variants.default;
  const paddingClasses = paddings[padding] || paddings.md;
  const borderClasses = borders[borderStyle] || borders.default;
  const hoverClasses = hover ? "card-hover" : "";
  const clickableClasses = onClick ? "cursor-pointer" : "";

  return (
    <div
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${paddingClasses} ${borderClasses} ${hoverClasses} ${clickableClasses}`}
    >
      {children}
    </div>
  );
}
