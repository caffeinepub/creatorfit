import CreatorCard from "@/components/ui/CreatorCard";
import ProgramCard from "@/components/ui/ProgramCard";
import StarRating from "@/components/ui/StarRating";
import {
  MOCK_CREATORS,
  MOCK_PROGRAMS,
  MOCK_TESTIMONIALS,
  type Testimonial,
} from "@/types";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  ChevronDown,
  Dumbbell,
  FlameKindling,
  Heart,
  PersonStanding,
  Play,
  Quote,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Utensils,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Category Data ─────────────────────────────────────────────────────────────
const CATEGORIES = [
  {
    name: "Fitness",
    icon: Dumbbell,
    count: 203,
    gradient: "from-primary/30 to-primary/5",
    hoverGradient: "group-hover:from-primary/50 group-hover:to-primary/15",
    iconColor: "text-primary",
    glowColor: "rgba(124,58,237,0.25)",
  },
  {
    name: "Yoga",
    icon: PersonStanding,
    count: 98,
    gradient: "from-violet-500/30 to-violet-500/5",
    hoverGradient:
      "group-hover:from-violet-500/50 group-hover:to-violet-500/15",
    iconColor: "text-violet-400",
    glowColor: "rgba(139,92,246,0.25)",
  },
  {
    name: "Nutrition",
    icon: Utensils,
    count: 67,
    gradient: "from-emerald-500/30 to-emerald-500/5",
    hoverGradient:
      "group-hover:from-emerald-500/50 group-hover:to-emerald-500/15",
    iconColor: "text-emerald-400",
    glowColor: "rgba(52,211,153,0.25)",
  },
  {
    name: "Strength",
    icon: Activity,
    count: 142,
    gradient: "from-orange-500/30 to-orange-500/5",
    hoverGradient:
      "group-hover:from-orange-500/50 group-hover:to-orange-500/15",
    iconColor: "text-orange-400",
    glowColor: "rgba(249,115,22,0.25)",
  },
  {
    name: "HIIT",
    icon: FlameKindling,
    count: 178,
    gradient: "from-secondary/30 to-secondary/5",
    hoverGradient: "group-hover:from-secondary/50 group-hover:to-secondary/15",
    iconColor: "text-secondary",
    glowColor: "rgba(255,107,53,0.25)",
  },
  {
    name: "Mindfulness",
    icon: Brain,
    count: 76,
    gradient: "from-accent/30 to-accent/5",
    hoverGradient: "group-hover:from-accent/50 group-hover:to-accent/15",
    iconColor: "text-accent",
    glowColor: "rgba(34,211,238,0.25)",
  },
  {
    name: "Mobility",
    icon: RotateCcw,
    count: 54,
    gradient: "from-teal-500/30 to-teal-500/5",
    hoverGradient: "group-hover:from-teal-500/50 group-hover:to-teal-500/15",
    iconColor: "text-teal-400",
    glowColor: "rgba(20,184,166,0.25)",
  },
  {
    name: "Recovery",
    icon: Heart,
    count: 41,
    gradient: "from-pink-500/30 to-pink-500/5",
    hoverGradient: "group-hover:from-pink-500/50 group-hover:to-pink-500/15",
    iconColor: "text-pink-400",
    glowColor: "rgba(236,72,153,0.25)",
  },
];

// ─── How It Works ──────────────────────────────────────────────────────────────
const HOW_IT_WORKS = [
  {
    step: "01",
    Icon: Search,
    title: "Browse Creators",
    description:
      "Explore 500+ world-class coaches across every discipline. Filter by category, specialty, and price to find your perfect match.",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/30",
  },
  {
    step: "02",
    Icon: BookOpen,
    title: "Join a Program",
    description:
      "Subscribe to your favorite creator, unlock their full program library, and get access to structured workouts built around your goals.",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/30",
  },
  {
    step: "03",
    Icon: TrendingUp,
    title: "Track Progress",
    description:
      "Follow sessions day by day, log your results, build streaks, and watch your transformation unfold with built-in progress tracking.",
    color: "text-secondary",
    bg: "bg-secondary/10",
    border: "border-secondary/30",
  },
];

// ─── Stats Band ────────────────────────────────────────────────────────────────
const FULL_STATS = [
  {
    Icon: Award,
    value: "500+",
    label: "Expert Creators",
    color: "text-primary",
  },
  { Icon: Users, value: "1M+", label: "Students", color: "text-accent" },
  {
    Icon: BookOpen,
    value: "50,000+",
    label: "Programs",
    color: "text-secondary",
  },
  {
    Icon: Star,
    value: "98%",
    label: "Satisfaction Rate",
    color: "text-yellow-400",
  },
];

const HERO_STATS = [
  { value: "5K+", label: "Creators" },
  { value: "1M+", label: "Students" },
  { value: "50K+", label: "Programs" },
];

// ─── Scroll Reveal ─────────────────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

function RevealSection({
  children,
  className = "",
}: { children: React.ReactNode; className?: string }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"} ${className}`}
    >
      {children}
    </div>
  );
}

// ─── Section Label ─────────────────────────────────────────────────────────────
function SectionLabel({
  icon: Icon,
  text,
  colorClass = "text-primary",
}: { icon?: React.ElementType; text: string; colorClass?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 mb-3 ${colorClass}`}>
      {Icon && <Icon className="w-4 h-4" />}
      <span className="font-body font-semibold text-sm uppercase tracking-widest">
        {text}
      </span>
    </div>
  );
}

// ─── Testimonial Card ──────────────────────────────────────────────────────────
function TestimonialCard({
  testimonial,
  index,
}: { testimonial: Testimonial; index: number }) {
  return (
    <motion.div
      className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-4 h-full relative overflow-hidden hover-lift"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      {/* Decorative quote mark */}
      <Quote
        className="absolute top-4 right-5 w-10 h-10 text-primary/10"
        fill="currentColor"
      />

      {/* Star rating */}
      <StarRating rating={testimonial.rating} size="sm" />

      {/* Quote text */}
      <blockquote className="text-foreground/85 font-body text-sm leading-relaxed flex-1 relative z-10">
        &ldquo;{testimonial.text}&rdquo;
      </blockquote>

      {/* Transformation metric */}
      {testimonial.metric && (
        <div className="flex items-center gap-3 bg-primary/10 border border-primary/20 rounded-xl px-4 py-2.5">
          <div className="text-primary font-display font-bold text-xl">
            {testimonial.metric}
          </div>
          <div className="text-xs text-muted-foreground font-body leading-tight">
            {testimonial.metricLabel}
          </div>
        </div>
      )}

      {/* Reviewer */}
      <div className="flex items-center gap-3 pt-1 border-t border-border">
        <img
          src={testimonial.userAvatar}
          alt={testimonial.userName}
          className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/30 shrink-0"
        />
        <div className="min-w-0">
          <p className="font-display font-bold text-foreground text-sm truncate">
            {testimonial.userName}
          </p>
          <p className="text-xs text-muted-foreground font-body truncate">
            {testimonial.programTitle} · {testimonial.creatorName}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Creators Carousel ─────────────────────────────────────────────────────────
function CreatorsCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const featuredCreators = MOCK_CREATORS.slice(0, 6);

  function scrollBy(dir: "left" | "right") {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -320 : 320, behavior: "smooth" });
  }

  const updateScrollState = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();
    return () => el.removeEventListener("scroll", updateScrollState);
  }, [updateScrollState]);

  return (
    <div className="relative">
      {/* Left arrow */}
      <button
        type="button"
        aria-label="Scroll left"
        onClick={() => scrollBy("left")}
        className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-elevated transition-all duration-200 hover:bg-primary hover:border-primary hover:text-primary-foreground ${canScrollLeft ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        data-ocid="creators-carousel-left"
      >
        <ArrowLeft className="w-4 h-4" />
      </button>

      {/* Cards */}
      <div
        ref={carouselRef}
        className="flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-thin"
        style={{ scrollbarWidth: "none" }}
      >
        {featuredCreators.map((creator, i) => (
          <motion.div
            key={creator.id}
            className="snap-start shrink-0 w-64"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
          >
            <CreatorCard creator={creator} />
          </motion.div>
        ))}
      </div>

      {/* Right arrow */}
      <button
        type="button"
        aria-label="Scroll right"
        onClick={() => scrollBy("right")}
        className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-elevated transition-all duration-200 hover:bg-primary hover:border-primary hover:text-primary-foreground ${canScrollRight ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        data-ocid="creators-carousel-right"
      >
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}

// ─── HomePage ──────────────────────────────────────────────────────────────────
export default function HomePage() {
  const trendingPrograms = MOCK_PROGRAMS.filter((p) => p.featured)
    .concat(MOCK_PROGRAMS.filter((p) => !p.featured))
    .slice(0, 8);

  return (
    <div className="w-full">
      {/* ── SECTION 1: HERO ─────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        data-ocid="hero-section"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&h=1080&fit=crop&q=90)",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        {/* Layered overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

        {/* Ambient glow orbs */}
        <div
          className="absolute top-1/4 left-0 w-[600px] h-[600px] rounded-full pointer-events-none opacity-60"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.20), transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-40"
          style={{
            background:
              "radial-gradient(circle, rgba(34,211,238,0.15), transparent 70%)",
          }}
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-8 py-24">
          {/* Pre-headline badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/15 border border-primary/35 rounded-full px-5 py-2 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-primary font-body font-semibold text-sm uppercase tracking-widest">
                The #1 Creator Training Platform
              </span>
            </div>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            className="text-hero text-white max-w-5xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Transform Your{" "}
            <span className="text-gradient-primary">Fitness Journey</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            className="font-body text-lg md:text-xl text-white/75 max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Train with world-class coaches. Follow personalized programs.
            Achieve the transformation you've always wanted — starting today.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link to="/signup">
              <button
                type="button"
                className="font-display font-bold text-white px-10 py-4 rounded-xl text-base uppercase tracking-wide transition-all duration-300 hover:scale-105"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.69 0.28 311), oklch(0.65 0.27 25))",
                  boxShadow:
                    "0 0 40px rgba(124,58,237,0.45), 0 4px 20px rgba(0,0,0,0.3)",
                }}
                data-ocid="hero-cta-primary"
              >
                Start Free Trial
              </button>
            </Link>
            <Link to="/explore">
              <button
                type="button"
                className="font-display font-bold text-white px-8 py-4 rounded-xl text-base uppercase tracking-wide border-2 border-white/25 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-white/45 transition-all duration-300"
                data-ocid="hero-cta-secondary"
              >
                <span className="flex items-center gap-2 justify-center">
                  <Play className="w-4 h-4" fill="currentColor" /> Browse
                  Creators
                </span>
              </button>
            </Link>
          </motion.div>

          {/* Floating stats */}
          <motion.div
            className="flex items-center justify-center gap-8 sm:gap-16 mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            {HERO_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-1"
              >
                {i > 0 && (
                  <div
                    className="hidden sm:block absolute h-8 w-px bg-white/15"
                    style={{ marginLeft: "-3rem" }}
                  />
                )}
                <span className="font-display font-bold text-2xl md:text-3xl text-white">
                  {stat.value}
                </span>
                <span className="font-body text-xs text-white/55 uppercase tracking-widest">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/35"
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <span className="font-body text-xs uppercase tracking-widest">
            Scroll
          </span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </section>

      {/* ── SECTION 2: FEATURED CREATORS ────────────────────────── */}
      <section
        className="bg-background py-20 px-4 sm:px-6 lg:px-8"
        data-ocid="featured-creators-section"
      >
        <div className="max-w-7xl mx-auto">
          <RevealSection className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
            <div>
              <SectionLabel icon={Zap} text="Top Creators This Week" />
              <h2 className="text-section-title text-foreground">
                Train With{" "}
                <span className="text-gradient-primary">The Best</span>
              </h2>
            </div>
            <Link to="/explore" data-ocid="view-all-creators-btn">
              <button
                type="button"
                className="font-display font-bold text-sm text-primary border border-primary/40 px-5 py-2.5 rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-200 shrink-0"
              >
                View All Creators →
              </button>
            </Link>
          </RevealSection>

          <RevealSection>
            <CreatorsCarousel />
          </RevealSection>
        </div>
      </section>

      {/* ── SECTION 3: CATEGORY GRID ─────────────────────────────── */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ background: "oklch(0.10 0.005 260)" }}
        data-ocid="categories-section"
      >
        <div className="max-w-6xl mx-auto">
          <RevealSection className="text-center mb-12">
            <SectionLabel
              text="Disciplines"
              colorClass="text-accent justify-center"
            />
            <h2 className="text-section-title text-foreground">
              Find Your Training Style
            </h2>
            <p className="font-body text-muted-foreground mt-3 max-w-xl mx-auto leading-relaxed">
              From explosive HIIT to mindful yoga — every discipline has
              world-class coaches waiting for you.
            </p>
          </RevealSection>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
              >
                <Link
                  to="/explore"
                  data-ocid={`category-card-${cat.name.toLowerCase()}`}
                >
                  <div
                    className={`group relative bg-gradient-to-br ${cat.gradient} ${cat.hoverGradient} border border-border hover:border-primary/40 rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:scale-[1.03] overflow-hidden`}
                  >
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-card/60 border border-border group-hover:scale-110 transition-transform duration-300">
                      <cat.icon className={`w-6 h-6 ${cat.iconColor}`} />
                    </div>
                    <h3 className="font-display font-bold text-foreground text-base">
                      {cat.name}
                    </h3>
                    <p className="font-body text-muted-foreground text-xs mt-1">
                      {cat.count} programs
                    </p>

                    {/* Decorative circle */}
                    <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-white/4 group-hover:bg-white/8 transition-all duration-300" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: HOW IT WORKS ──────────────────────────────── */}
      <section
        className="bg-background py-20 px-4 sm:px-6 lg:px-8"
        data-ocid="how-it-works-section"
      >
        <div className="max-w-5xl mx-auto">
          <RevealSection className="text-center mb-14">
            <SectionLabel
              text="Simple Process"
              colorClass="text-secondary justify-center"
            />
            <h2 className="text-section-title text-foreground">
              How CreatorFit Works
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Connector lines between steps */}
            <div className="hidden md:flex absolute top-14 left-1/3 right-1/3 h-px bg-gradient-to-r from-primary/30 via-accent/40 to-transparent" />
            <div className="hidden md:flex absolute top-14 left-2/3 right-0 h-px bg-gradient-to-r from-accent/40 via-secondary/30 to-transparent" />

            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.step}
                className={`relative flex flex-col gap-5 bg-card border ${step.border} rounded-2xl p-8 hover-lift group`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                data-ocid={`how-it-works-step-${i + 1}`}
              >
                <div className="flex items-center gap-4">
                  {/* Step number */}
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-lg text-white shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.69 0.28 311), oklch(0.78 0.26 210))",
                    }}
                  >
                    {step.step}
                  </div>
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl ${step.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <step.Icon className={`w-5 h-5 ${step.color}`} />
                  </div>
                </div>

                <div>
                  <h3 className="font-display font-bold text-foreground text-xl mb-2">
                    {step.title}
                  </h3>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: TRENDING PROGRAMS ─────────────────────────── */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ background: "oklch(0.10 0.005 260)" }}
        data-ocid="featured-programs-section"
      >
        <div className="max-w-7xl mx-auto">
          <RevealSection className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
            <div>
              <SectionLabel
                icon={FlameKindling}
                text="Hot Right Now"
                colorClass="text-secondary"
              />
              <h2 className="text-section-title text-foreground">
                Trending Programs
              </h2>
            </div>
            <Link to="/explore" data-ocid="browse-all-programs-btn">
              <button
                type="button"
                className="font-display font-bold text-sm text-primary border border-primary/40 px-5 py-2.5 rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-200 shrink-0"
              >
                Browse All Programs →
              </button>
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trendingPrograms.map((program, i) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
              >
                <ProgramCard program={program} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: TESTIMONIALS ──────────────────────────────── */}
      <section
        className="bg-background py-20 px-4 sm:px-6 lg:px-8"
        data-ocid="testimonials-section"
      >
        <div className="max-w-6xl mx-auto">
          <RevealSection className="text-center mb-12">
            <SectionLabel
              icon={Users}
              text="Community Stories"
              colorClass="text-primary justify-center"
            />
            <h2 className="text-section-title text-foreground">
              Real Results.{" "}
              <span className="text-gradient-warm">Real People.</span>
            </h2>
            <p className="font-body text-muted-foreground mt-3 max-w-xl mx-auto leading-relaxed">
              Over 1,000,000 members have transformed their lives. Here are just
              a few of their stories.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {MOCK_TESTIMONIALS.map((testimonial, i) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: STATS BAND ─────────────────────────────────── */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ background: "oklch(0.10 0.005 260)" }}
        data-ocid="stats-band-section"
      >
        <RevealSection>
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {FULL_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="flex flex-col items-center gap-2 group"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300">
                  <stat.Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <span
                  className={`font-display font-bold text-3xl md:text-4xl ${stat.color}`}
                >
                  {stat.value}
                </span>
                <span className="font-body text-muted-foreground text-sm">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* ── SECTION 8: FINAL CTA BANNER ──────────────────────────── */}
      <section
        className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
        data-ocid="cta-banner-section"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.12 0.10 311) 0%, oklch(0.08 0.04 311) 50%, oklch(0.10 0.08 25) 100%)",
        }}
      >
        {/* Glow orbs */}
        <div
          className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.22), transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,107,53,0.14), transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full blur-3xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(34,211,238,0.08), transparent 70%)",
          }}
        />

        <RevealSection>
          <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-8">
            <div className="inline-flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-5 py-2 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="font-body font-semibold text-sm text-white/70 uppercase tracking-widest">
                Join the Movement
              </span>
            </div>

            <h2 className="font-display font-bold text-5xl md:text-6xl text-white leading-tight tracking-tighter">
              Ready to Start
              <br />
              <span className="text-gradient-primary">Your Journey?</span>
            </h2>

            <p className="font-body text-white/65 text-lg max-w-xl leading-relaxed">
              Start free. No credit card required. Get instant access to
              programs from the world's best coaches — and begin your
              transformation today.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link to="/signup">
                <button
                  type="button"
                  className="font-display font-bold text-white px-12 py-4 rounded-xl text-base uppercase tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.69 0.28 311), oklch(0.65 0.27 25))",
                    boxShadow: "0 0 50px rgba(124,58,237,0.50)",
                  }}
                  data-ocid="cta-banner-start-btn"
                >
                  Start Free Trial
                </button>
              </Link>
              <Link to="/explore">
                <button
                  type="button"
                  className="font-display font-bold text-white/75 px-8 py-4 rounded-xl text-base border border-white/20 hover:bg-white/8 hover:border-white/35 transition-all duration-200"
                  data-ocid="cta-banner-explore-btn"
                >
                  Explore Programs
                </button>
              </Link>
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  );
}
