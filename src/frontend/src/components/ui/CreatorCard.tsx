import { Button } from "@/components/ui/button";
import {
  CATEGORY_COLORS,
  type Category,
  type Creator,
  formatFollowers,
} from "@/types";
import { Link } from "@tanstack/react-router";
import { BadgeCheck, BookOpen, Star, Users } from "lucide-react";

interface CreatorCardProps {
  creator: Creator;
  compact?: boolean;
}

export default function CreatorCard({
  creator,
  compact = false,
}: CreatorCardProps) {
  return (
    <Link
      to="/creator/$creatorId"
      params={{ creatorId: creator.id }}
      className="group relative bg-card border border-border rounded-xl overflow-hidden cursor-pointer flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_oklch(0.69_0.28_311_/_0.18)] hover:border-primary/40"
      data-ocid={`creator-card-${creator.id}`}
    >
      {/* Cover / Avatar area */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={creator.avatar}
          alt={creator.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Featured glow ring */}
        {creator.featured && (
          <div className="absolute inset-0 ring-2 ring-primary/30 rounded-xl pointer-events-none" />
        )}

        {/* Verified badge */}
        {creator.verified && (
          <div className="absolute top-3 right-3 bg-primary rounded-full p-1 shadow-lg">
            <BadgeCheck className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
        )}

        {/* Featured label */}
        {creator.featured && (
          <div className="absolute top-3 left-3">
            <span className="text-[10px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-secondary/90 text-secondary-foreground">
              Featured
            </span>
          </div>
        )}

        {/* Name overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
          <h3 className="font-display font-bold text-white text-sm sm:text-base leading-tight truncate">
            {creator.name}
          </h3>
          <p className="text-white/65 text-xs font-body mt-0.5 truncate">
            {creator.handle}
          </p>
        </div>
      </div>

      {/* Card body */}
      <div className="p-3 sm:p-4 flex flex-col gap-2.5 flex-1">
        {/* Headline */}
        <p className="text-xs sm:text-sm text-foreground/80 font-body leading-snug line-clamp-2">
          {creator.headline}
        </p>

        {/* Category badges */}
        <div className="flex flex-wrap gap-1">
          {creator.categories.slice(0, 2).map((cat) => (
            <span
              key={cat}
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-display font-bold border ${CATEGORY_COLORS[cat as Category]}`}
            >
              {cat}
            </span>
          ))}
          {creator.categories.length > 2 && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-body text-muted-foreground bg-muted border border-border">
              +{creator.categories.length - 2}
            </span>
          )}
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="w-3 h-3 shrink-0" />
            <span className="font-body font-medium">
              {formatFollowers(creator.followerCount)}
            </span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <BookOpen className="w-3 h-3 shrink-0" />
            <span className="font-body font-medium">
              {creator.programCount}
            </span>
          </div>
          <div className="flex items-center gap-1 text-yellow-400 ml-auto">
            <Star className="w-3 h-3 shrink-0" fill="currentColor" />
            <span className="font-body font-semibold text-foreground">
              {creator.rating}
            </span>
          </div>
        </div>

        {!compact && (
          <div className="text-xs text-muted-foreground font-body border-t border-border pt-2.5">
            <span className="line-clamp-1 text-foreground/60">
              {creator.shortBio}
            </span>
          </div>
        )}

        {/* CTA */}
        <div className="mt-auto pt-1">
          <Button
            size="sm"
            variant="outline"
            className="w-full font-display font-bold text-xs border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-[0_0_12px_oklch(0.69_0.28_311_/_0.3)] transition-all duration-200"
            data-ocid={`creator-card-cta-${creator.id}`}
          >
            View Profile
          </Button>
        </div>
      </div>
    </Link>
  );
}
