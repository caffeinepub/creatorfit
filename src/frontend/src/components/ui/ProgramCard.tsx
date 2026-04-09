import { Badge } from "@/components/ui/badge";
import {
  CATEGORY_COLORS,
  type Category,
  DIFFICULTY_COLORS,
  type Program,
  formatPrice,
} from "@/types";
import { Link } from "@tanstack/react-router";
import { Calendar, Clock, Star, Users } from "lucide-react";

interface ProgramCardProps {
  program: Program;
  compact?: boolean;
}

export default function ProgramCard({
  program,
  compact = false,
}: ProgramCardProps) {
  return (
    <Link
      to="/program/$programId"
      params={{ programId: program.id }}
      className="group block bg-card border border-border rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_oklch(0.78_0.26_210_/_0.15)] hover:border-accent/40"
      data-ocid={`program-card-${program.id}`}
    >
      {/* Cover image */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img
          src={program.coverImage}
          alt={program.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Price badge */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          {program.originalPrice && (
            <span className="text-xs text-white/55 line-through font-body hidden sm:inline">
              {formatPrice(program.originalPrice)}
            </span>
          )}
          <span className="bg-primary text-primary-foreground text-xs sm:text-sm font-display font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg shadow-lg">
            {formatPrice(program.price)}
          </span>
        </div>

        {/* Category + difficulty badges */}
        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-display font-bold border ${CATEGORY_COLORS[program.category as Category]}`}
          >
            {program.category}
          </span>
        </div>

        {/* Featured badge */}
        {program.featured && (
          <div className="absolute top-2.5 left-2.5">
            <span className="text-[10px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-secondary/90 text-secondary-foreground">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-3 sm:p-4 flex flex-col gap-2">
        {/* Title */}
        <h3 className="font-display font-bold text-foreground text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-accent transition-colors duration-200">
          {program.title}
        </h3>

        {/* Creator row */}
        <div className="flex items-center gap-1.5 min-w-0">
          <img
            src={program.creatorAvatar}
            alt={program.creatorName}
            className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover shrink-0 ring-1 ring-border"
          />
          <span className="text-xs text-muted-foreground font-body truncate flex-1 min-w-0">
            {program.creatorName}
          </span>
          <Badge
            variant="outline"
            className={`shrink-0 text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 font-display font-bold ${DIFFICULTY_COLORS[program.difficulty]}`}
          >
            {program.difficulty}
          </Badge>
        </div>

        {!compact && (
          <>
            {/* Stats row */}
            <div className="flex items-center gap-2.5 text-[10px] sm:text-xs text-muted-foreground font-body">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 shrink-0" />
                {program.durationWeeks}w
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 shrink-0" />
                {program.sessionDurationMinutes}m
              </span>
              <span className="flex items-center gap-1 ml-auto">
                <Users className="w-3 h-3 shrink-0" />
                {program.enrolledCount >= 1000
                  ? `${(program.enrolledCount / 1000).toFixed(1)}K`
                  : program.enrolledCount}
              </span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1.5 pt-1.5 border-t border-border">
              <div className="flex items-center gap-0.5">
                {([1, 2, 3, 4, 5] as const).map((star) => (
                  <Star
                    key={star}
                    className={`w-3 h-3 ${star <= Math.round(program.rating) ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground/30"}`}
                  />
                ))}
              </div>
              <span className="text-xs font-display font-bold text-foreground">
                {program.rating}
              </span>
              <span className="text-[10px] text-muted-foreground font-body">
                ({program.reviewCount.toLocaleString()})
              </span>
            </div>
          </>
        )}
      </div>
    </Link>
  );
}
