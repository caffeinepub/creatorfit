import { CATEGORY_COLORS, type Category } from "@/types";

interface CategoryBadgeProps {
  category: Category;
  size?: "sm" | "md" | "lg";
  onClick?: (category: Category) => void;
  active?: boolean;
}

const sizeClasses = {
  sm: "text-xs px-2 py-0.5",
  md: "text-sm px-3 py-1",
  lg: "text-sm px-4 py-1.5 font-semibold",
};

export default function CategoryBadge({
  category,
  size = "md",
  onClick,
  active = false,
}: CategoryBadgeProps) {
  const colorClass =
    CATEGORY_COLORS[category] ??
    "bg-muted/50 text-muted-foreground border-border";

  const baseClasses = `inline-flex items-center rounded-full border font-body font-medium transition-all duration-200 ${sizeClasses[size]}`;

  const activeClass = active
    ? `${colorClass} ring-1 ring-current scale-105`
    : colorClass;

  if (onClick) {
    return (
      <button
        onClick={() => onClick(category)}
        className={`${baseClasses} ${activeClass} cursor-pointer hover:scale-105 hover:shadow-sm`}
        type="button"
        aria-pressed={active}
        data-ocid={`category-badge-${category.toLowerCase()}`}
      >
        {category}
      </button>
    );
  }

  return (
    <span
      className={`${baseClasses} ${colorClass}`}
      data-ocid={`category-badge-${category.toLowerCase()}`}
    >
      {category}
    </span>
  );
}
