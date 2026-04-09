import CategoryBadge from "@/components/ui/CategoryBadge";
import ProgramCard from "@/components/ui/ProgramCard";
import StarRating from "@/components/ui/StarRating";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  type Creator,
  MOCK_CREATORS,
  MOCK_REVIEWS,
  type PricingTier,
  formatFollowers,
  getCreatorById,
  getProgramsByCreator,
} from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  Award,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Globe,
  GraduationCap,
  Heart,
  Instagram,
  MapPin,
  Share2,
  Shield,
  Star,
  Users,
  Video,
  Youtube,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { SiTiktok } from "react-icons/si";

// ─── Types ────────────────────────────────────────────────────────────────────

type TabId = "programs" | "classes" | "about" | "reviews";
import type { Category } from "@/types";
type ProgramFilter = "All" | Category;

// ─── Mock live classes data ───────────────────────────────────────────────────

const MOCK_CLASSES = [
  {
    id: "cls-1",
    title: "Morning Power Hour: Strength + Conditioning",
    datetime: "Mon Apr 14 · 7:00 AM",
    duration: 60,
    capacity: 50,
    enrolled: 42,
    type: "Live",
    level: "Intermediate",
  },
  {
    id: "cls-2",
    title: "HIIT Ignite: 30-Minute Metabolic Blast",
    datetime: "Wed Apr 16 · 6:30 AM",
    duration: 30,
    capacity: 75,
    enrolled: 67,
    type: "Live",
    level: "All Levels",
  },
  {
    id: "cls-3",
    title: "Weekly Q&A + Form Review Session",
    datetime: "Fri Apr 18 · 5:00 PM",
    duration: 60,
    capacity: 100,
    enrolled: 88,
    type: "Q&A",
    level: "All Levels",
  },
  {
    id: "cls-4",
    title: "Lower Body Strength Deep Dive",
    datetime: "Sat Apr 19 · 10:00 AM",
    duration: 75,
    capacity: 40,
    enrolled: 31,
    type: "Live",
    level: "Advanced",
  },
];

// ─── Default pricing tiers (fallback) ────────────────────────────────────────

const DEFAULT_PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    price: 9.99,
    billingPeriod: "month",
    description: "Perfect for getting started",
    features: [
      "Access to 3 programs",
      "Community forum access",
      "Basic progress tracking",
      "Email support",
    ],
    isPopular: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: 19.99,
    billingPeriod: "month",
    description: "Most popular for serious athletes",
    features: [
      "All programs unlocked",
      "Monthly live Q&A session",
      "Downloadable resources",
      "Priority community access",
      "Advanced analytics",
    ],
    isPopular: true,
  },
  {
    id: "elite",
    name: "Elite",
    price: 49.99,
    billingPeriod: "month",
    description: "For those who want it all",
    features: [
      "Everything in Pro",
      "Monthly 1:1 coaching call",
      "Priority support",
      "Custom program adjustments",
      "Early access to new content",
    ],
    isPopular: false,
  },
];

// ─── Creator Not Found ────────────────────────────────────────────────────────

function CreatorNotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center gap-6 px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-24 h-24 rounded-full bg-muted/50 flex items-center justify-center border border-border"
      >
        <Users className="w-10 h-10 text-muted-foreground" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <h1 className="font-display text-3xl font-bold text-foreground mb-3">
          Creator Not Found
        </h1>
        <p className="text-muted-foreground font-body max-w-sm mx-auto">
          This creator profile doesn't exist or may have been removed. Explore
          our community of expert coaches instead.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <Link to="/explore">
          <Button
            className="gradient-accent-purple text-primary-foreground border-0 hover:opacity-90 h-11 px-8 font-display"
            data-ocid="creator-not-found-cta"
          >
            Browse Creators
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function CreatorProfilePage() {
  const { creatorId } = useParams({ from: "/creator/$creatorId" });
  const creator = getCreatorById(creatorId) as Creator | undefined;

  const [activeTab, setActiveTab] = useState<TabId>("programs");
  const [programFilter, setProgramFilter] = useState<ProgramFilter>("All");
  const [isFollowing, setIsFollowing] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  if (!creator) return <CreatorNotFound />;

  const creatorPrograms = getProgramsByCreator(creator.id);
  const filteredPrograms =
    programFilter === "All"
      ? creatorPrograms
      : creatorPrograms.filter((p) => p.category === programFilter);

  const pricingTiers =
    creator.pricingTiers && creator.pricingTiers.length > 0
      ? creator.pricingTiers
      : DEFAULT_PRICING_TIERS;

  const startingPrice = pricingTiers.reduce(
    (min, t) => (t.price < min ? t.price : min),
    pricingTiers[0].price,
  );

  const creatorReviews = MOCK_REVIEWS.filter((r) => r.creatorId === creator.id);
  const reviewsToShow =
    creatorReviews.length > 0 ? creatorReviews : MOCK_REVIEWS.slice(0, 5);
  const avgRating =
    reviewsToShow.reduce((sum, r) => sum + r.rating, 0) / reviewsToShow.length;

  const relatedCreators = MOCK_CREATORS.filter(
    (c) =>
      c.id !== creator.id &&
      c.categories.some((cat) => creator.categories.includes(cat)),
  ).slice(0, 4);

  const tabs: { id: TabId; label: string; count?: number }[] = [
    { id: "programs", label: "Programs", count: creatorPrograms.length },
    { id: "classes", label: "Live Classes", count: MOCK_CLASSES.length },
    { id: "about", label: "About" },
    { id: "reviews", label: "Reviews", count: creator.reviewCount },
  ];

  const filters: ProgramFilter[] = [
    "All",
    ...Array.from(new Set(creatorPrograms.map((p) => p.category))),
  ];

  const socialLinks = [
    creator.socialLinks.instagram && {
      icon: <Instagram className="w-4 h-4" />,
      label: `@${creator.socialLinks.instagram}`,
      href: `https://instagram.com/${creator.socialLinks.instagram}`,
      color: "text-pink-400",
      ocid: "creator-social-instagram",
    },
    creator.socialLinks.youtube && {
      icon: <Youtube className="w-4 h-4" />,
      label: creator.socialLinks.youtube,
      href: `https://youtube.com/@${creator.socialLinks.youtube}`,
      color: "text-red-400",
      ocid: "creator-social-youtube",
    },
    creator.socialLinks.tiktok && {
      icon: <SiTiktok className="w-3.5 h-3.5" />,
      label: `@${creator.socialLinks.tiktok}`,
      href: `https://tiktok.com/@${creator.socialLinks.tiktok}`,
      color: "text-foreground",
      ocid: "creator-social-tiktok",
    },
    creator.socialLinks.website && {
      icon: <Globe className="w-4 h-4" />,
      label: "Website",
      href: creator.socialLinks.website,
      color: "text-accent",
      ocid: "creator-social-website",
    },
  ].filter(Boolean) as {
    icon: React.ReactNode;
    label: string;
    href: string;
    color: string;
    ocid: string;
  }[];

  return (
    <div className="min-h-screen bg-background">
      {/* ─── HERO BANNER ─────────────────────────────────────────────── */}
      <div className="relative">
        {/* Full-bleed banner */}
        <div
          className="relative h-52 sm:h-72 md:h-88 overflow-hidden"
          style={{ height: "clamp(200px, 30vw, 360px)" }}
        >
          {creator.coverImage ? (
            <img
              src={creator.coverImage}
              alt={`${creator.name} banner`}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full gradient-accent-purple" />
          )}
          {/* 40% dark overlay bottom-to-top */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
          {/* Top actions on banner */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              type="button"
              className="w-9 h-9 rounded-full glass-dark flex items-center justify-center text-foreground hover:bg-white/20 transition-all duration-200"
              aria-label="Share profile"
              data-ocid="creator-share-btn"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
          {/* Stats overlay on banner */}
          <div className="absolute bottom-4 right-4 hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-1.5 glass-dark rounded-full px-3 py-1.5">
              <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
              <span className="font-display font-bold text-sm text-foreground">
                {creator.rating.toFixed(1)}
              </span>
              <span className="text-muted-foreground text-xs font-body">
                ({creator.reviewCount.toLocaleString()})
              </span>
            </div>
            <div className="flex items-center gap-1.5 glass-dark rounded-full px-3 py-1.5">
              <Users className="w-3.5 h-3.5 text-accent" />
              <span className="font-display font-bold text-sm text-foreground">
                {formatFollowers(creator.followerCount)}
              </span>
              <span className="text-muted-foreground text-xs font-body">
                followers
              </span>
            </div>
          </div>
        </div>

        {/* ─── CREATOR PROFILE CARD ────────────────────────────────────── */}
        <div className="bg-card border-b border-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            {/* Avatar overlap row */}
            <div
              className="flex items-end gap-4"
              style={{ marginTop: "-60px" }}
            >
              <div className="relative shrink-0 z-10">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full ring-4 ring-card shadow-elevated overflow-hidden">
                  <img
                    src={creator.avatar}
                    alt={creator.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
                {creator.verified && (
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-card flex items-center justify-center shadow-md">
                    <CheckCircle2
                      className="w-7 h-7 text-primary"
                      fill="currentColor"
                    />
                  </div>
                )}
              </div>

              {/* Mobile: spacer to push buttons right */}
              <div className="flex-1" />

              {/* Action buttons — right-aligned, vertically centered at avatar bottom */}
              <div className="flex items-center gap-2 pb-3">
                <Button
                  variant="outline"
                  size="sm"
                  data-ocid="creator-follow-btn"
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`h-9 gap-1.5 font-display transition-all duration-200 ${
                    isFollowing
                      ? "border-primary text-primary bg-primary/10 hover:bg-primary/20"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
                  }`}
                >
                  <Bell
                    className={`w-3.5 h-3.5 ${isFollowing ? "fill-primary" : ""}`}
                  />
                  {isFollowing ? "Following" : "Follow"}
                </Button>
                <Button
                  size="sm"
                  data-ocid="creator-subscribe-btn"
                  className="h-9 gap-1.5 gradient-accent-purple text-primary-foreground border-0 hover:opacity-90 shadow-glow-primary font-display"
                >
                  <Zap className="w-3.5 h-3.5" />
                  Subscribe · from ${startingPrice}/mo
                </Button>
              </div>
            </div>

            {/* Name + meta row */}
            <div className="pt-4 pb-5 space-y-3">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                  {creator.name}
                </h1>
                {creator.verified && (
                  <Badge className="bg-primary/15 text-primary border-primary/30 text-xs font-body">
                    Verified Creator
                  </Badge>
                )}
              </div>

              {/* Headline */}
              <p className="font-display text-base sm:text-lg text-muted-foreground italic">
                "{creator.headline}"
              </p>

              {/* Location + handle */}
              <div className="flex flex-wrap items-center gap-3 text-sm font-body text-muted-foreground">
                {creator.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    {creator.location}
                  </span>
                )}
                <span className="text-muted-foreground/50">·</span>
                <span className="text-muted-foreground/70">
                  {creator.handle}
                </span>
                {creator.joinedDate && (
                  <>
                    <span className="text-muted-foreground/50">·</span>
                    <span>Joined {creator.joinedDate}</span>
                  </>
                )}
              </div>

              {/* Category badges */}
              <div className="flex flex-wrap gap-2">
                {creator.categories.map((cat) => (
                  <CategoryBadge key={cat} category={cat} size="sm" />
                ))}
              </div>

              {/* Social links row */}
              {socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {socialLinks.map((link) => (
                    <a
                      key={link.ocid}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-muted/30 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 group"
                      data-ocid={link.ocid}
                    >
                      <span
                        className={`${link.color} group-hover:scale-110 transition-transform`}
                      >
                        {link.icon}
                      </span>
                      <span className="text-xs font-body text-muted-foreground group-hover:text-foreground transition-colors">
                        {link.label}
                      </span>
                      <ExternalLink className="w-3 h-3 text-muted-foreground/40 group-hover:text-muted-foreground/70 transition-colors" />
                    </a>
                  ))}
                </div>
              )}

              {/* Stats grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                {[
                  {
                    label: "Followers",
                    value: formatFollowers(creator.followerCount),
                    icon: <Users className="w-4 h-4" />,
                    color: "text-accent",
                    ocid: "creator-stat-followers",
                  },
                  {
                    label: "Programs",
                    value: String(creator.programCount),
                    icon: <BookOpen className="w-4 h-4" />,
                    color: "text-primary",
                    ocid: "creator-stat-programs",
                  },
                  {
                    label: "Students",
                    value: formatFollowers(creator.totalStudents),
                    icon: <GraduationCap className="w-4 h-4" />,
                    color: "text-secondary",
                    ocid: "creator-stat-students",
                  },
                  {
                    label: "Rating",
                    value: creator.rating.toFixed(1),
                    icon: (
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ),
                    color: "text-yellow-400",
                    ocid: "creator-stat-rating",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border hover:border-primary/30 transition-colors"
                    data-ocid={stat.ocid}
                  >
                    <div className={`${stat.color} shrink-0`}>{stat.icon}</div>
                    <div>
                      <div className="font-display font-bold text-base text-foreground leading-tight">
                        {stat.value}
                      </div>
                      <div className="text-muted-foreground font-body text-xs">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── STICKY NAV TABS ─────────────────────────────────────────── */}
      <div className="sticky top-0 z-30 bg-card/95 backdrop-blur border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div
            className="flex overflow-x-auto scrollbar-thin gap-0"
            style={{ scrollbarWidth: "none" }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 flex items-center gap-1.5 px-5 py-3.5 text-sm font-display font-semibold transition-all duration-200 border-b-2 ${
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                }`}
                data-ocid={`creator-tab-${tab.id}`}
              >
                {tab.label}
                {tab.count !== undefined && (
                  <span
                    className={`text-xs rounded-full px-1.5 py-0.5 font-body ${
                      activeTab === tab.id
                        ? "bg-primary/20 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {tab.count.toLocaleString()}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── TAB CONTENT ─────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* ── PROGRAMS TAB ─────────────────────────────────────────── */}
        {activeTab === "programs" && (
          <motion.div
            key="programs"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {/* Filter pills */}
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setProgramFilter(filter)}
                  className={`px-4 py-1.5 rounded-full text-sm font-body font-medium border transition-all duration-200 ${
                    programFilter === filter
                      ? "bg-primary text-primary-foreground border-primary shadow-glow-primary"
                      : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                  }`}
                  data-ocid={`program-filter-${filter.toLowerCase().replace(/ /g, "-")}`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* 4-column grid */}
            {filteredPrograms.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredPrograms.map((program, idx) => (
                  <motion.div
                    key={program.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.06 }}
                    data-ocid={`program-card-${program.id}`}
                  >
                    <ProgramCard program={program} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div
                className="text-center py-16 rounded-2xl border border-dashed border-border bg-muted/20"
                data-ocid="creator-programs-empty"
              >
                <BookOpen className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="font-display font-bold text-foreground mb-1">
                  No programs yet
                </p>
                <p className="text-muted-foreground text-sm font-body">
                  Check back soon for new content from {creator.name}.
                </p>
              </div>
            )}

            {/* ── PRICING TIERS ──────────────────────────────────────── */}
            <PricingSection creator={creator} tiers={pricingTiers} />
          </motion.div>
        )}

        {/* ── CLASSES TAB ──────────────────────────────────────────── */}
        {activeTab === "classes" && (
          <motion.div
            key="classes"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-display text-xl font-bold text-foreground">
                  Upcoming Live Classes
                </h2>
                <p className="text-muted-foreground font-body text-sm mt-1">
                  Join {creator.name.split(" ")[0]} live for interactive
                  training sessions
                </p>
              </div>
              <Badge className="bg-accent/15 text-accent border-accent/30 font-display">
                {MOCK_CLASSES.length} upcoming
              </Badge>
            </div>

            {MOCK_CLASSES.map((cls, idx) => (
              <motion.div
                key={cls.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.07 }}
                className="group flex items-start gap-4 p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all duration-200 hover:shadow-card"
                data-ocid={`class-card-${cls.id}`}
              >
                {/* class row - type=button not needed here, it's a div */}
                {/* Calendar icon block */}
                <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex flex-col items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <h3 className="font-display font-bold text-foreground text-base leading-snug">
                        {cls.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                        <span className="flex items-center gap-1 text-sm text-muted-foreground font-body">
                          <Calendar className="w-3.5 h-3.5" />
                          {cls.datetime}
                        </span>
                        <span className="flex items-center gap-1 text-sm text-muted-foreground font-body">
                          <Clock className="w-3.5 h-3.5" />
                          {cls.duration} min
                        </span>
                        <span className="flex items-center gap-1 text-sm text-muted-foreground font-body">
                          <Users className="w-3.5 h-3.5" />
                          {cls.enrolled}/{cls.capacity} spots
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Badge
                        className={`text-xs font-body ${
                          cls.type === "Live"
                            ? "bg-red-500/15 text-red-400 border-red-500/30"
                            : "bg-accent/15 text-accent border-accent/30"
                        }`}
                      >
                        {cls.type === "Live" && (
                          <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block mr-1 animate-pulse" />
                        )}
                        {cls.type}
                      </Badge>
                      <Badge className="text-xs font-body bg-muted text-muted-foreground border-border">
                        {cls.level}
                      </Badge>
                    </div>
                  </div>

                  {/* Capacity bar */}
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${(cls.enrolled / cls.capacity) * 100}%`,
                          background:
                            cls.enrolled / cls.capacity > 0.8
                              ? "oklch(var(--secondary))"
                              : "oklch(var(--primary))",
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground font-body shrink-0">
                      {cls.capacity - cls.enrolled} spots left
                    </span>
                    <Button
                      size="sm"
                      className="h-8 text-xs gradient-accent-purple text-primary-foreground border-0 hover:opacity-90 font-display shrink-0"
                      data-ocid={`class-join-btn-${cls.id}`}
                    >
                      <Video className="w-3 h-3 mr-1" />
                      Join
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* ── ABOUT TAB ────────────────────────────────────────────── */}
        {activeTab === "about" && (
          <motion.div
            key="about"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Full bio */}
            <div
              className="rounded-2xl bg-card border border-border p-6 space-y-4"
              data-ocid="creator-about-bio"
            >
              <h2 className="font-display text-xl font-bold text-foreground">
                About {creator.name}
              </h2>
              <p className="text-muted-foreground font-body leading-relaxed text-[15px]">
                {creator.bio}
              </p>
            </div>

            {/* Stats highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                {
                  label: "Years Teaching",
                  value: "10+",
                  icon: <Award className="w-5 h-5" />,
                  color: "text-primary",
                },
                {
                  label: "Students Taught",
                  value: formatFollowers(creator.totalStudents),
                  icon: <GraduationCap className="w-5 h-5" />,
                  color: "text-accent",
                },
                {
                  label: "Programs Created",
                  value: String(creator.programCount),
                  icon: <BookOpen className="w-5 h-5" />,
                  color: "text-secondary",
                },
                {
                  label: "Rating",
                  value: `${creator.rating.toFixed(1)}/5`,
                  icon: (
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ),
                  color: "text-yellow-400",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-card border border-border p-4 text-center"
                >
                  <div className={`${stat.color} flex justify-center mb-2`}>
                    {stat.icon}
                  </div>
                  <div className="font-display text-2xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground font-body text-xs mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Credentials & Certifications */}
            {creator.credentials.length > 0 && (
              <div
                className="rounded-2xl bg-card border border-border p-6 space-y-4"
                data-ocid="creator-credentials"
              >
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <h2 className="font-display text-xl font-bold text-foreground">
                    Credentials &amp; Certifications
                  </h2>
                </div>
                <ul className="space-y-3">
                  {creator.credentials.map((cred) => (
                    <li key={cred} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground font-body text-sm leading-relaxed">
                        {cred}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Teaching Philosophy */}
            <div
              className="rounded-2xl border border-primary/20 bg-primary/5 p-6 space-y-3"
              data-ocid="creator-philosophy"
            >
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary" />
                <h2 className="font-display text-xl font-bold text-foreground">
                  Teaching Philosophy
                </h2>
              </div>
              <p className="text-muted-foreground font-body leading-relaxed text-[15px]">
                Every program I create is built on three pillars: science-backed
                methodology, sustainable progression, and community
                accountability. I believe fitness isn't about perfection — it's
                about consistent, intelligent effort over time. My goal is to
                give you both the tools and the confidence to reach results you
                never thought possible.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-2">
                {["Science-Based", "Progressive", "Community-First"].map(
                  (pillar) => (
                    <div
                      key={pillar}
                      className="text-center p-3 rounded-xl bg-primary/10 border border-primary/20"
                    >
                      <span className="text-primary font-display text-xs font-bold">
                        {pillar}
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Social links in About */}
            {socialLinks.length > 0 && (
              <div
                className="rounded-2xl bg-card border border-border p-6 space-y-4"
                data-ocid="creator-social-links"
              >
                <h2 className="font-display text-xl font-bold text-foreground">
                  Follow {creator.name.split(" ")[0]}
                </h2>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.ocid}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border bg-muted/30 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 group"
                    >
                      <span
                        className={`${link.color} group-hover:scale-110 transition-transform`}
                      >
                        {link.icon}
                      </span>
                      <span className="text-sm font-body text-foreground">
                        {link.label}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-muted-foreground/50" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* ── REVIEWS TAB ──────────────────────────────────────────── */}
        {activeTab === "reviews" && (
          <motion.div
            key="reviews"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {/* Rating summary card */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 rounded-2xl bg-card border border-border">
              <div className="text-center shrink-0">
                <div className="font-display text-6xl font-bold text-foreground leading-none">
                  {avgRating.toFixed(1)}
                </div>
                <div className="mt-2">
                  <StarRating rating={avgRating} size="md" />
                </div>
                <p className="text-muted-foreground text-sm font-body mt-1">
                  {creator.reviewCount.toLocaleString()} reviews
                </p>
              </div>

              <div className="flex-1 w-full space-y-2.5">
                {[5, 4, 3, 2, 1].map((star) => {
                  const pct =
                    star === 5
                      ? 78
                      : star === 4
                        ? 15
                        : star === 3
                          ? 5
                          : star === 2
                            ? 1
                            : 1;
                  return (
                    <div key={star} className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground w-3 font-body shrink-0">
                        {star}
                      </span>
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400 shrink-0" />
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-yellow-400 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{
                            duration: 0.6,
                            delay: (5 - star) * 0.08,
                          }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-8 text-right font-body shrink-0">
                        {pct}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Review cards */}
            <div className="space-y-4">
              {reviewsToShow.map((review, idx) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="p-5 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors"
                  data-ocid={`review-card-${review.id}`}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <Avatar className="w-10 h-10 shrink-0">
                      <AvatarImage
                        src={review.userAvatar}
                        alt={review.userName}
                      />
                      <AvatarFallback className="bg-muted text-foreground font-display font-bold text-sm">
                        {review.userName.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between flex-wrap gap-1">
                        <div className="flex items-center gap-2">
                          <span className="font-display font-bold text-foreground text-sm">
                            {review.userName}
                          </span>
                          {review.verified && (
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-primary"
                              fill="currentColor"
                            />
                          )}
                        </div>
                        <span className="text-muted-foreground text-xs font-body">
                          {review.date}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <StarRating rating={review.rating} size="sm" />
                        {review.helpful > 0 && (
                          <span className="text-xs text-muted-foreground font-body">
                            {review.helpful} found helpful
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">
                    "{review.text}"
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ─── RELATED CREATORS CAROUSEL ───────────────────────────── */}
        {relatedCreators.length > 0 && (
          <RelatedCreatorsSection
            creators={relatedCreators}
            carouselRef={carouselRef}
            categories={creator.categories}
          />
        )}
      </div>

      {/* ─── MOBILE STICKY SUBSCRIBE ─────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-card/95 backdrop-blur border-t border-border sm:hidden">
        <Button
          className="w-full h-12 gradient-accent-purple text-primary-foreground border-0 hover:opacity-90 font-display text-base shadow-glow-primary"
          data-ocid="creator-subscribe-mobile-btn"
        >
          <Zap className="w-4 h-4 mr-2" />
          Subscribe · from ${startingPrice}/mo
        </Button>
      </div>
    </div>
  );
}

// ─── Pricing Section ──────────────────────────────────────────────────────────

function PricingSection({
  creator,
  tiers,
}: {
  creator: Creator;
  tiers: PricingTier[];
}) {
  return (
    <div className="mt-4">
      <div className="text-center mb-8">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
          Choose Your Plan
        </h2>
        <p className="text-muted-foreground font-body">
          Unlock all of {creator.name.split(" ")[0]}'s content with a
          subscription
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {tiers.map((tier, idx) => (
          <motion.div
            key={tier.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className={`relative rounded-2xl p-6 flex flex-col gap-4 border transition-all duration-300 hover:shadow-elevated ${
              tier.isPopular
                ? "border-primary bg-primary/5 shadow-lg glow-purple"
                : "border-border bg-card hover:border-primary/40"
            }`}
            data-ocid={`pricing-tier-${tier.id}`}
          >
            {tier.isPopular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <Badge className="gradient-accent-purple text-primary-foreground border-0 text-xs font-display px-3 py-1 shadow-lg">
                  Most Popular
                </Badge>
              </div>
            )}

            <div>
              <h3 className="font-display text-lg font-bold text-foreground mb-1">
                {tier.name}
              </h3>
              <p className="text-muted-foreground text-xs font-body">
                {tier.description}
              </p>
            </div>

            <div className="flex items-baseline gap-1">
              <span className="font-display text-3xl font-bold text-foreground">
                ${tier.price}
              </span>
              <span className="text-muted-foreground text-sm font-body">
                /{tier.billingPeriod === "month" ? "mo" : "one-time"}
              </span>
            </div>

            <ul className="space-y-2.5 flex-1">
              {tier.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm font-body text-muted-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  {feature}
                </li>
              ))}
            </ul>

            <Button
              className={`w-full font-display ${
                tier.isPopular
                  ? "gradient-accent-purple text-primary-foreground border-0 hover:opacity-90 shadow-glow-primary"
                  : "border-border hover:border-primary/50"
              }`}
              variant={tier.isPopular ? "default" : "outline"}
              data-ocid={`pricing-cta-${tier.id}`}
            >
              {tier.isPopular ? "Get Started" : `Subscribe · $${tier.price}/mo`}
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Related Creators ─────────────────────────────────────────────────────────

function RelatedCreatorsSection({
  creators,
  carouselRef,
  categories,
}: {
  creators: Creator[];
  carouselRef: React.RefObject<HTMLDivElement | null>;
  categories: string[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-12 pt-8 border-t border-border"
      data-ocid="related-creators-section"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">
            Similar Creators
          </h2>
          <p className="text-muted-foreground font-body text-sm mt-1">
            More experts in {categories.slice(0, 2).join(" & ")}
          </p>
        </div>
        <Link to="/explore">
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground font-body gap-1"
            data-ocid="related-creators-view-all"
          >
            View all
            <ChevronRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      <div ref={carouselRef} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {creators.map((c, idx) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: idx * 0.08 }}
          >
            <Link to="/creator/$creatorId" params={{ creatorId: c.id }}>
              <div
                className="group rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/40 hover:shadow-card transition-all duration-200 cursor-pointer"
                data-ocid={`related-creator-${c.id}`}
              >
                {/* Banner */}
                <div className="relative h-20 overflow-hidden">
                  <img
                    src={c.coverImage}
                    alt={c.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                <div className="p-4 -mt-6 relative">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full ring-2 ring-card overflow-hidden mb-2">
                    <img
                      src={c.avatar}
                      alt={c.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="font-display font-bold text-sm text-foreground truncate">
                    {c.name}
                  </div>
                  <div className="text-muted-foreground font-body text-xs truncate">
                    {c.shortBio}
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-display font-bold text-foreground">
                      {c.rating.toFixed(1)}
                    </span>
                    <span className="text-xs text-muted-foreground font-body">
                      · {formatFollowers(c.followerCount)}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
