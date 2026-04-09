import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  reviewCount?: number;
}

const sizeMap = {
  sm: "w-3.5 h-3.5",
  md: "w-4 h-4",
  lg: "w-5 h-5",
};

const textSizeMap = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

export default function StarRating({
  rating,
  maxStars = 5,
  size = "md",
  showValue = false,
  reviewCount,
}: StarRatingProps) {
  const filled = Math.floor(rating);
  const partial = rating - filled;
  const empty = maxStars - filled - (partial > 0 ? 1 : 0);

  const filledStars = Array.from({ length: filled }, (_, i) => `f${i}`);
  const emptyStars = Array.from(
    { length: empty },
    (_, i) => `e${maxStars - empty + i}`,
  );

  return (
    <div
      className="flex items-center gap-1.5"
      aria-label={`${rating} out of ${maxStars} stars`}
    >
      <div className="flex items-center gap-0.5">
        {filledStars.map((key) => (
          <Star
            key={key}
            className={`${sizeMap[size]} text-yellow-400 shrink-0`}
            fill="currentColor"
          />
        ))}
        {partial > 0 && (
          <span className="relative inline-block shrink-0">
            <Star className={`${sizeMap[size]} text-muted-foreground`} />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${partial * 100}%` }}
            >
              <Star
                className={`${sizeMap[size]} text-yellow-400`}
                fill="currentColor"
              />
            </span>
          </span>
        )}
        {emptyStars.map((key) => (
          <Star
            key={key}
            className={`${sizeMap[size]} text-muted-foreground/40 shrink-0`}
          />
        ))}
      </div>
      {showValue && (
        <span
          className={`font-display font-bold text-foreground ${textSizeMap[size]}`}
        >
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span
          className={`text-muted-foreground font-body ${textSizeMap[size]}`}
        >
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  );
}
