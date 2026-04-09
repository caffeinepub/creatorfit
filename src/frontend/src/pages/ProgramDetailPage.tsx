import CategoryBadge from "@/components/ui/CategoryBadge";
import StarRating from "@/components/ui/StarRating";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  DIFFICULTY_COLORS,
  MOCK_PROGRAMS,
  formatFollowers,
  formatPrice,
  getCreatorById,
  getProgramById,
  getProgramsByCreator,
} from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Download,
  Gift,
  Globe,
  Instagram,
  Lock,
  Medal,
  MessageSquare,
  Play,
  Share2,
  Shield,
  Smartphone,
  Star,
  Users,
  Youtube,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface CurriculumLesson {
  id: string;
  title: string;
  duration: string;
  preview: boolean;
}

interface CurriculumModule {
  id: string;
  title: string;
  lessonsCount: number;
  totalHours: string;
  lessons: CurriculumLesson[];
}

interface ReviewData {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  text: string;
  helpful: number;
  verified: boolean;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const LESSON_TITLES = [
  "Introduction & Foundations",
  "Warm-Up Protocol",
  "Main Training Block",
  "Technique Deep Dive",
  "Cooldown & Recovery",
  "Progressive Overload Strategy",
  "Mobility Flow",
  "Finisher Circuit",
  "Skill Refinement",
  "Peak Performance Session",
];

const MODULE_NAMES = [
  "Foundations",
  "Build Phase",
  "Power Phase",
  "Metabolic",
  "Peak Week",
  "Deload & Recover",
  "Advanced Module",
  "Mastery Phase",
];

const RATING_BARS = [
  { stars: 5, percent: 72 },
  { stars: 4, percent: 18 },
  { stars: 3, percent: 7 },
  { stars: 2, percent: 2 },
  { stars: 1, percent: 1 },
];

const FALLBACK_REVIEWS: ReviewData[] = [
  {
    id: "r1",
    userName: "Jamie O.",
    userAvatar: "https://randomuser.me/api/portraits/women/1.jpg",
    rating: 5,
    date: "March 2026",
    text: "Honestly the best investment I've made in my fitness. The structure is incredible and I saw real results within the first two weeks.",
    helpful: 142,
    verified: true,
  },
  {
    id: "r2",
    userName: "Marcus W.",
    userAvatar: "https://randomuser.me/api/portraits/men/2.jpg",
    rating: 5,
    date: "February 2026",
    text: "I've done a ton of online programs and this is by far the most well-organized. Every session has clear purpose.",
    helpful: 98,
    verified: true,
  },
  {
    id: "r3",
    userName: "Priya K.",
    userAvatar: "https://randomuser.me/api/portraits/women/3.jpg",
    rating: 4,
    date: "January 2026",
    text: "Great program with clear instructions. I modified a few exercises for my bad knee and it still worked beautifully.",
    helpful: 64,
    verified: true,
  },
  {
    id: "r4",
    userName: "Tyler B.",
    userAvatar: "https://randomuser.me/api/portraits/men/4.jpg",
    rating: 5,
    date: "April 2026",
    text: "Never thought I'd actually finish a 12-week program but here I am. The progression felt manageable every single week.",
    helpful: 77,
    verified: true,
  },
  {
    id: "r5",
    userName: "Elena V.",
    userAvatar: "https://randomuser.me/api/portraits/women/5.jpg",
    rating: 5,
    date: "March 2026",
    text: "My confidence in the gym is completely different now. The coaching cues and form breakdown are absolutely top notch.",
    helpful: 55,
    verified: false,
  },
  {
    id: "r6",
    userName: "Jordan S.",
    userAvatar: "https://randomuser.me/api/portraits/men/6.jpg",
    rating: 4,
    date: "April 2026",
    text: "The level of coaching here is insane for the price. Would absolutely recommend to anyone serious about results.",
    helpful: 41,
    verified: true,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function buildCurriculum(weeks: number): CurriculumModule[] {
  const moduleCount = Math.min(Math.max(weeks, 4), 8);
  return Array.from({ length: moduleCount }, (_, mi) => {
    const modKey = `mod-${mi}`;
    const count = mi === 0 ? 5 : mi % 3 === 0 ? 3 : 4;
    const lessons: CurriculumLesson[] = Array.from(
      { length: count },
      (_, li) => ({
        id: `${modKey}-l${li}`,
        title: LESSON_TITLES[(mi * 3 + li) % LESSON_TITLES.length],
        duration: `${10 + li * 4}:${String((li * 9) % 60).padStart(2, "0")}`,
        preview: mi === 0 && li < 2,
      }),
    );
    return {
      id: modKey,
      title: `Module ${mi + 1}: ${MODULE_NAMES[mi] ?? `Phase ${mi + 1}`}`,
      lessonsCount: count,
      totalHours: `${(count * 0.65).toFixed(1)} hrs`,
      lessons,
    };
  });
}

// ─── Breadcrumb ───────────────────────────────────────────────────────────────

function Breadcrumb({
  creatorName,
  programTitle,
}: { creatorName: string; programTitle: string }) {
  return (
    <nav
      className="flex items-center gap-1.5 text-xs text-muted-foreground font-body flex-wrap"
      aria-label="Breadcrumb"
    >
      <Link to="/" className="hover:text-foreground transition-colors">
        Home
      </Link>
      <ChevronRight className="w-3 h-3 shrink-0" />
      <Link to="/explore" className="hover:text-foreground transition-colors">
        Explore
      </Link>
      <ChevronRight className="w-3 h-3 shrink-0" />
      <span className="truncate max-w-[120px] hover:text-foreground transition-colors cursor-default">
        {creatorName}
      </span>
      <ChevronRight className="w-3 h-3 shrink-0" />
      <span className="text-foreground font-medium truncate max-w-[140px]">
        {programTitle}
      </span>
    </nav>
  );
}

// ─── Rating Bar ───────────────────────────────────────────────────────────────

function RatingBar({ stars, percent }: { stars: number; percent: number }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-0.5 shrink-0 w-20">
        {Array.from({ length: 5 }, (_, i) => {
          const starKey = `rb-${stars}-star-${i}`;
          return (
            <Star
              key={starKey}
              className={`w-3 h-3 ${i < stars ? "text-yellow-400" : "text-muted-foreground/30"}`}
              fill={i < stars ? "currentColor" : "none"}
            />
          );
        })}
      </div>
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-yellow-400 rounded-full transition-all duration-700"
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="text-xs text-muted-foreground font-body w-8 text-right">
        {percent}%
      </span>
    </div>
  );
}

// ─── Curriculum Module Accordion ──────────────────────────────────────────────

function ModuleAccordion({
  module,
  isOpen,
  onToggle,
}: {
  module: CurriculumModule;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        type="button"
        className="w-full flex items-center justify-between p-4 text-left bg-card hover:bg-muted/30 transition-colors duration-200"
        onClick={onToggle}
        aria-expanded={isOpen}
        data-ocid={`curriculum-module-${module.id}`}
      >
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
            <BookOpen className="w-4 h-4 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="font-display font-semibold text-foreground text-sm leading-snug">
              {module.title}
            </p>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              {module.lessonsCount} lessons • {module.totalHours}
            </p>
          </div>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground shrink-0 ml-2 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key={`${module.id}-content`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="bg-background/50 border-t border-border divide-y divide-border/50">
              {module.lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-muted/20 transition-colors duration-150"
                >
                  <div className="shrink-0">
                    {lesson.preview ? (
                      <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center">
                        <Play className="w-3.5 h-3.5 text-accent fill-current ml-0.5" />
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center">
                        <Lock className="w-3 h-3 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <span
                    className={`flex-1 text-sm font-body min-w-0 truncate ${
                      lesson.preview
                        ? "text-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {lesson.title}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    {lesson.preview && (
                      <Badge className="text-[10px] bg-accent/10 text-accent border-accent/20 font-medium px-1.5 py-0.5">
                        Preview
                      </Badge>
                    )}
                    <span className="text-xs text-muted-foreground font-mono">
                      {lesson.duration}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Enrollment Modal ─────────────────────────────────────────────────────────

function EnrollmentModal({
  open,
  onClose,
  programTitle,
  price,
  originalPrice,
  coverImage,
}: {
  open: boolean;
  onClose: () => void;
  programTitle: string;
  price: number;
  originalPrice?: number;
  coverImage: string;
}) {
  const [success, setSuccess] = useState(false);

  function handleConfirm() {
    setSuccess(true);
    setTimeout(() => {
      onClose();
      setSuccess(false);
    }, 2800);
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-md bg-card border-border p-0 overflow-hidden"
        data-ocid="enroll-modal"
      >
        {!success ? (
          <>
            <div className="relative h-40 overflow-hidden">
              <img
                src={coverImage}
                alt={programTitle}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5">
                <p className="text-xs text-muted-foreground font-body mb-1">
                  You're enrolling in
                </p>
                <p className="font-display font-bold text-foreground text-lg leading-tight line-clamp-2">
                  {programTitle}
                </p>
              </div>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between bg-muted/40 rounded-xl p-4">
                <div>
                  <p className="text-xs text-muted-foreground font-body">
                    Total price
                  </p>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-2xl font-display font-bold text-foreground">
                      {formatPrice(price)}
                    </span>
                    {originalPrice && (
                      <span className="text-sm text-muted-foreground line-through font-body">
                        {formatPrice(originalPrice)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  {originalPrice && (
                    <Badge className="bg-secondary/20 text-secondary border-secondary/30 text-xs font-semibold mb-1">
                      {Math.round((1 - price / originalPrice) * 100)}% OFF
                    </Badge>
                  )}
                  <p className="text-xs text-muted-foreground font-body">
                    One-time payment
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {[
                  "Full lifetime access",
                  "7-day free trial",
                  "30-day money-back guarantee",
                  "All devices included",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm font-body text-muted-foreground"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-1">
                <Button
                  variant="outline"
                  className="flex-1 font-display font-semibold border-border"
                  onClick={onClose}
                  data-ocid="enroll-modal-cancel"
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 h-11 font-display font-bold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary shadow-lg shadow-primary/25 transition-all duration-200 hover:scale-[1.02]"
                  onClick={handleConfirm}
                  data-ocid="enroll-modal-confirm"
                >
                  Confirm Enrollment
                </Button>
              </div>
              <p className="text-center text-xs text-muted-foreground font-body">
                By enrolling you agree to our Terms of Service
              </p>
            </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-10 flex flex-col items-center gap-4 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 300 }}
              >
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </motion.div>
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-foreground">
                You're enrolled!
              </p>
              <p className="text-muted-foreground font-body text-sm mt-1">
                Welcome to {programTitle}. Your journey starts now.
              </p>
            </div>
            <Button
              className="font-display font-semibold bg-gradient-to-r from-primary to-primary/80"
              onClick={() => {
                onClose();
                setSuccess(false);
              }}
            >
              Go to Dashboard
            </Button>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ─── Enrollment Card ──────────────────────────────────────────────────────────

function EnrollCard({
  price,
  originalPrice,
  coverImage,
  lessonCount,
  onEnroll,
}: {
  price: number;
  originalPrice?: number;
  coverImage: string;
  lessonCount: number;
  onEnroll: () => void;
}) {
  const monthlyPrice = (price / 4).toFixed(2);

  return (
    <div
      className="rounded-2xl border border-border bg-card overflow-hidden shadow-xl sticky top-24"
      data-ocid="enroll-card"
    >
      {/* Cover preview */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={coverImage}
          alt="Program preview"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/70 to-transparent" />
        <button
          type="button"
          className="absolute inset-0 flex items-center justify-center group"
          aria-label="Preview video"
          data-ocid="enroll-preview-play"
        >
          <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-200 shadow-lg shadow-primary/30">
            <Play className="w-6 h-6 text-primary-foreground fill-current ml-0.5" />
          </div>
        </button>
        <div className="absolute top-3 right-3">
          <Badge className="bg-secondary/90 text-secondary-foreground border-0 text-xs font-display font-bold backdrop-blur-sm">
            7-Day Free Trial
          </Badge>
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Price */}
        <div>
          <div className="flex items-end gap-3">
            <span className="text-3xl font-display font-bold text-foreground">
              {formatPrice(price)}
            </span>
            {originalPrice && (
              <span className="text-lg text-muted-foreground line-through font-body">
                {formatPrice(originalPrice)}
              </span>
            )}
            {originalPrice && (
              <Badge className="ml-auto bg-secondary/20 text-secondary border-secondary/30 text-xs font-semibold">
                {Math.round((1 - price / originalPrice) * 100)}% OFF
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground font-body mt-1">
            or ${monthlyPrice}/mo with monthly plan
          </p>
        </div>

        {/* CTAs */}
        <div className="space-y-2.5">
          <Button
            className="w-full h-12 text-base font-display font-bold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary shadow-lg shadow-primary/25 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            onClick={onEnroll}
            data-ocid="enroll-now-btn"
          >
            Enroll Now
          </Button>
          <Button
            variant="outline"
            className="w-full h-11 font-display font-semibold border-border hover:border-primary/50 hover:text-primary transition-all duration-200"
            data-ocid="free-trial-btn"
          >
            Start Free 7-Day Trial
          </Button>
        </div>

        {/* Includes */}
        <div>
          <p className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-3">
            What's Included
          </p>
          <ul className="space-y-2">
            {[
              "Full lifetime access",
              `${lessonCount} video lessons`,
              "Downloadable resources",
              "Certificate of completion",
              "Community access",
              "Mobile & tablet access",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm font-body text-foreground/90"
              >
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <Separator />

        {/* Guarantee */}
        <div className="flex items-center gap-3 py-1">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-display font-semibold text-foreground">
              30-Day Money-Back Guarantee
            </p>
            <p className="text-xs text-muted-foreground font-body">
              No questions asked. Full refund.
            </p>
          </div>
        </div>

        <Separator />

        {/* Share + Gift */}
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="flex-1 gap-2 text-muted-foreground hover:text-foreground font-body"
            data-ocid="share-btn"
          >
            <Share2 className="w-4 h-4" />
            Share
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex-1 gap-2 text-muted-foreground hover:text-foreground font-body"
            data-ocid="gift-btn"
          >
            <Gift className="w-4 h-4" />
            Gift
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Related Program Card ─────────────────────────────────────────────────────

function RelatedProgramCard({
  program,
}: { program: (typeof MOCK_PROGRAMS)[0] }) {
  return (
    <Link
      to="/program/$programId"
      params={{ programId: program.id }}
      className="flex-none w-64 group"
      data-ocid={`related-program-${program.id}`}
    >
      <div className="rounded-xl overflow-hidden border border-border bg-card hover:border-primary/40 transition-all duration-200 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={program.coverImage}
            alt={program.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
          <div className="absolute top-2 left-2">
            <CategoryBadge category={program.category} size="sm" />
          </div>
          <div className="absolute bottom-2 right-2 bg-card/90 backdrop-blur-sm rounded-full px-2 py-0.5">
            <span className="text-xs font-display font-bold text-foreground">
              {formatPrice(program.price)}
            </span>
          </div>
        </div>
        <div className="p-3">
          <p className="font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {program.title}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <StarRating rating={program.rating} size="sm" />
            <span className="text-xs text-muted-foreground font-body">
              ({program.reviewCount.toLocaleString()})
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ProgramDetailPage() {
  const { programId } = useParams({ strict: false }) as { programId: string };
  const program = getProgramById(programId) ?? MOCK_PROGRAMS[0];
  const creator = getCreatorById(program.creatorId) ?? {
    ...MOCK_PROGRAMS[0],
    id: "unknown",
  };
  const curriculum = buildCurriculum(program.durationWeeks);
  const totalLessons = curriculum.reduce((acc, m) => acc + m.lessonsCount, 0);
  const totalModules = curriculum.length;

  // Related programs: same creator or same category, excluding current
  const relatedPrograms = [
    ...getProgramsByCreator(program.creatorId).filter(
      (p) => p.id !== program.id,
    ),
    ...MOCK_PROGRAMS.filter(
      (p) =>
        p.category === program.category &&
        p.id !== program.id &&
        p.creatorId !== program.creatorId,
    ),
  ].slice(0, 5);

  const [openModules, setOpenModules] = useState<Set<string>>(
    new Set(["mod-0"]),
  );
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const programReviews: ReviewData[] =
    program.reviews && program.reviews.length > 0
      ? program.reviews.map((r) => ({
          id: r.id,
          userName: r.userName,
          userAvatar: r.userAvatar,
          rating: r.rating,
          date: r.date,
          text: r.text,
          helpful: r.helpful,
          verified: r.verified,
        }))
      : FALLBACK_REVIEWS;

  const visibleReviews = showAllReviews
    ? programReviews
    : programReviews.slice(0, 3);

  function toggleModule(id: string) {
    setOpenModules((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function scrollCarousel(dir: "left" | "right") {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: dir === "left" ? -280 : 280,
      behavior: "smooth",
    });
  }

  const programDetails = [
    {
      icon: Clock,
      label: "Duration",
      value: `${program.durationWeeks} weeks`,
      color: "text-primary",
    },
    {
      icon: Calendar,
      label: "Sessions/Week",
      value: `${program.sessionsPerWeek}x / week`,
      color: "text-accent",
    },
    {
      icon: Play,
      label: "Per Session",
      value: `${program.sessionDurationMinutes} min`,
      color: "text-secondary",
    },
    {
      icon: Users,
      label: "Students",
      value: program.enrolledCount.toLocaleString(),
      color: "text-yellow-400",
    },
    {
      icon: Award,
      label: "Difficulty",
      value: program.difficulty,
      color: "text-primary",
    },
    { icon: Globe, label: "Language", value: "English", color: "text-accent" },
    {
      icon: Smartphone,
      label: "Access",
      value: "All devices",
      color: "text-secondary",
    },
    {
      icon: Download,
      label: "Resources",
      value: "Downloadable",
      color: "text-muted-foreground",
    },
    {
      icon: Medal,
      label: "Certificate",
      value: "Yes",
      color: "text-yellow-400",
    },
    {
      icon: MessageSquare,
      label: "Support",
      value: "Community",
      color: "text-primary",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <EnrollmentModal
        open={enrollModalOpen}
        onClose={() => setEnrollModalOpen(false)}
        programTitle={program.title}
        price={program.price}
        originalPrice={program.originalPrice}
        coverImage={program.coverImage}
      />

      {/* ── HERO: Full-bleed program image ── */}
      <section className="relative w-full h-[480px] sm:h-[520px] overflow-hidden">
        <img
          src={program.coverImage}
          alt={program.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* 50% dark overlay */}
        <div className="absolute inset-0 bg-black/50" />
        {/* Bottom gradient for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        {/* Gradient accent bar at top */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-secondary" />

        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-10">
            {/* Breadcrumb */}
            <div className="mb-5">
              {creator && "name" in creator ? (
                <Breadcrumb
                  creatorName={creator.name}
                  programTitle={program.title}
                />
              ) : null}
            </div>

            {/* Badges row */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <CategoryBadge category={program.category} size="sm" />
              <span
                className={`inline-flex items-center rounded-full border text-xs px-2 py-0.5 font-body font-medium ${DIFFICULTY_COLORS[program.difficulty]}`}
              >
                {program.difficulty}
              </span>
              <div className="flex items-center gap-1.5 bg-card/80 backdrop-blur-sm rounded-full border border-border/60 px-2.5 py-0.5">
                <Clock className="w-3 h-3 text-accent" />
                <span className="text-xs font-body text-foreground/90">
                  {program.durationWeeks} weeks
                </span>
              </div>
              <div className="flex items-center gap-1.5 bg-card/80 backdrop-blur-sm rounded-full border border-border/60 px-2.5 py-0.5">
                <Zap className="w-3 h-3 text-secondary" />
                <span className="text-xs font-body text-foreground/90">
                  {program.sessionsPerWeek}x / week
                </span>
              </div>
              {program.originalPrice && (
                <Badge className="bg-secondary/20 text-secondary border-secondary/30 text-xs font-semibold backdrop-blur-sm">
                  {Math.round(
                    (1 - program.price / program.originalPrice) * 100,
                  )}
                  % OFF
                </Badge>
              )}
              {program.featured && (
                <Badge className="bg-yellow-500/15 text-yellow-400 border-yellow-500/30 text-xs backdrop-blur-sm">
                  ⭐ Featured
                </Badge>
              )}
            </div>

            {/* Program title */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white leading-tight mb-4 max-w-3xl drop-shadow-md"
            >
              {program.title}
            </motion.h1>

            {/* Stats row */}
            <div className="flex flex-wrap items-center gap-4">
              <StarRating
                rating={program.rating}
                size="sm"
                showValue
                reviewCount={program.reviewCount}
              />
              <div className="flex items-center gap-1.5 text-sm text-white/80 font-body">
                <Users className="w-4 h-4 text-accent" />
                <span className="text-white font-semibold">
                  {program.enrolledCount.toLocaleString()}
                </span>
                <span>enrolled</span>
              </div>
              {program.price === 0 ? (
                <Badge className="bg-primary/80 text-primary-foreground border-0 text-sm font-display font-bold px-3 py-1">
                  Free
                </Badge>
              ) : (
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-display font-bold text-white">
                    {formatPrice(program.price)}
                  </span>
                  {program.originalPrice && (
                    <span className="text-base text-white/50 line-through font-body">
                      {formatPrice(program.originalPrice)}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Mobile enrollment card ── */}
      <div className="lg:hidden border-b border-border px-4 py-6 bg-card">
        <EnrollCard
          price={program.price}
          originalPrice={program.originalPrice}
          coverImage={program.coverImage}
          lessonCount={totalLessons}
          onEnroll={() => setEnrollModalOpen(true)}
        />
      </div>

      {/* ── Main content area ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 lg:gap-12">
          {/* ─ Left column ─ */}
          <div className="space-y-12 min-w-0">
            {/* Program description + creator mini-card */}
            <section className="space-y-5">
              <p className="text-base text-muted-foreground font-body leading-relaxed">
                {program.description}
              </p>
              {creator && "name" in creator && (
                <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 border border-border/60">
                  <Avatar className="w-12 h-12 ring-2 ring-primary/20 shrink-0">
                    <AvatarImage src={creator.avatar} alt={creator.name} />
                    <AvatarFallback className="bg-primary/10 text-primary font-display font-bold">
                      {creator.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-display font-semibold text-foreground text-sm truncate">
                        {creator.name}
                      </p>
                      {creator.verified && (
                        <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground font-body">
                      {formatFollowers(creator.followerCount)} Followers
                    </p>
                  </div>
                  <Link
                    to="/creator/$creatorId"
                    params={{ creatorId: creator.id }}
                    className="text-xs font-display font-semibold text-primary hover:text-primary/80 transition-colors whitespace-nowrap"
                    data-ocid="creator-profile-link"
                  >
                    View Profile →
                  </Link>
                </div>
              )}
            </section>

            {/* ── Section 2: What You'll Learn ── */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-2xl border border-border p-6 md:p-8"
            >
              <h2 className="text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                </div>
                What You'll Learn
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(program.outcomes.length > 0
                  ? program.outcomes
                  : [
                      "Build functional strength with proper technique and form",
                      "Master progressive overload to continuously improve",
                      "Develop explosive power and athletic performance",
                      "Prevent injury with built-in mobility and recovery",
                      "Understand training science to program your own workouts",
                      "Track and measure progress with evidence-based methods",
                    ]
                )
                  .slice(0, 8)
                  .map((outcome) => (
                    <motion.div
                      key={outcome.slice(0, 30)}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5 shrink-0">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm text-muted-foreground font-body leading-relaxed">
                        {outcome}
                      </span>
                    </motion.div>
                  ))}
              </div>
            </motion.section>

            {/* ── Section 3: Curriculum Accordion ── */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-display font-bold text-foreground flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-primary" />
                  </div>
                  Curriculum
                </h2>
                <p className="text-sm text-muted-foreground font-body text-right">
                  <span className="text-foreground font-semibold">
                    {totalModules}
                  </span>{" "}
                  Modules,{" "}
                  <span className="text-foreground font-semibold">
                    {totalLessons}
                  </span>{" "}
                  Lessons
                </p>
              </div>
              <div className="space-y-3">
                {curriculum.map((module) => (
                  <ModuleAccordion
                    key={module.id}
                    module={module}
                    isOpen={openModules.has(module.id)}
                    onToggle={() => toggleModule(module.id)}
                  />
                ))}
              </div>
            </motion.section>

            {/* ── Section 4: About the Instructor ── */}
            {creator && "name" in creator && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-2xl border border-border p-6 md:p-8"
              >
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                  Your Instructor
                </h2>
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="shrink-0 flex flex-col items-center sm:items-start gap-3">
                    <Avatar className="w-24 h-24 ring-2 ring-primary/20">
                      <AvatarImage src={creator.avatar} alt={creator.name} />
                      <AvatarFallback className="bg-primary/10 text-primary font-display font-bold text-2xl">
                        {creator.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-center sm:text-left">
                      <div className="flex items-center gap-2">
                        <p className="font-display font-bold text-foreground text-lg leading-tight">
                          {creator.name}
                        </p>
                        {creator.verified && (
                          <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-primary-foreground" />
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground font-body">
                        {creator.shortBio}
                      </p>
                    </div>
                    {/* Creator stats */}
                    <div className="flex gap-4 text-center mt-1">
                      <div>
                        <p className="text-base font-display font-bold text-primary">
                          {formatFollowers(creator.followerCount)}
                        </p>
                        <p className="text-xs text-muted-foreground font-body">
                          Followers
                        </p>
                      </div>
                      <div>
                        <p className="text-base font-display font-bold text-accent">
                          {creator.programCount}
                        </p>
                        <p className="text-xs text-muted-foreground font-body">
                          Programs
                        </p>
                      </div>
                      <div>
                        <p className="text-base font-display font-bold text-secondary">
                          {creator.rating}
                        </p>
                        <p className="text-xs text-muted-foreground font-body">
                          Rating
                        </p>
                      </div>
                    </div>
                    {/* Credentials */}
                    <div className="flex flex-wrap gap-1.5 justify-center sm:justify-start">
                      {creator.credentials.slice(0, 3).map((cred) => (
                        <Badge
                          key={cred}
                          variant="outline"
                          className="text-xs font-body border-border text-muted-foreground"
                        >
                          {cred}
                        </Badge>
                      ))}
                    </div>
                    {/* Social links */}
                    <div className="flex gap-2">
                      {creator.socialLinks?.instagram && (
                        <a
                          href={`https://instagram.com/${creator.socialLinks.instagram}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors"
                          aria-label="Instagram"
                          data-ocid="instructor-instagram"
                        >
                          <Instagram className="w-4 h-4" />
                        </a>
                      )}
                      {creator.socialLinks?.youtube && (
                        <a
                          href={`https://youtube.com/@${creator.socialLinks.youtube}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors"
                          aria-label="YouTube"
                          data-ocid="instructor-youtube"
                        >
                          <Youtube className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">
                      {creator.bio}
                    </p>
                    <Link
                      to="/creator/$creatorId"
                      params={{ creatorId: creator.id }}
                      className="inline-flex items-center gap-2 text-sm font-display font-semibold text-primary hover:text-primary/80 transition-colors"
                      data-ocid="instructor-profile-link"
                    >
                      View Full Profile
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.section>
            )}

            {/* ── Section 5: Student Reviews ── */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                  <Star
                    className="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                  />
                </div>
                Student Reviews
              </h2>

              {/* Rating breakdown */}
              <div className="flex flex-col sm:flex-row gap-6 p-6 bg-card rounded-2xl border border-border mb-6">
                <div className="flex flex-col items-center justify-center shrink-0 gap-1">
                  <span className="text-5xl font-display font-bold text-foreground">
                    {program.rating.toFixed(1)}
                  </span>
                  <StarRating rating={program.rating} size="md" />
                  <span className="text-xs text-muted-foreground font-body mt-1">
                    {program.reviewCount.toLocaleString()} reviews
                  </span>
                </div>
                <Separator orientation="vertical" className="hidden sm:block" />
                <div className="flex-1 space-y-2">
                  {RATING_BARS.map((bar) => (
                    <RatingBar
                      key={`rbar-${bar.stars}`}
                      stars={bar.stars}
                      percent={bar.percent}
                    />
                  ))}
                </div>
              </div>

              {/* Review cards */}
              <div className="space-y-4">
                {visibleReviews.map((review, i) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.08 }}
                    className="bg-card rounded-xl border border-border p-5"
                    data-ocid={`review-card-${review.id}`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <Avatar className="w-9 h-9 shrink-0">
                        <AvatarImage
                          src={review.userAvatar}
                          alt={review.userName}
                        />
                        <AvatarFallback className="bg-primary/10 text-primary font-display font-bold text-sm">
                          {review.userName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-display font-semibold text-foreground text-sm">
                            {review.userName}
                          </p>
                          {review.verified && (
                            <Badge className="text-[10px] bg-primary/10 text-primary border-primary/20 px-1.5 py-0.5">
                              Verified
                            </Badge>
                          )}
                          <span className="text-xs text-muted-foreground font-body">
                            {review.date}
                          </span>
                        </div>
                        <StarRating rating={review.rating} size="sm" />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                      {review.text}
                    </p>
                    {review.helpful > 0 && (
                      <p className="text-xs text-muted-foreground font-body mt-3">
                        <span className="text-foreground font-semibold">
                          {review.helpful}
                        </span>{" "}
                        people found this helpful
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>

              {!showAllReviews && programReviews.length > 3 && (
                <div className="mt-4 text-center">
                  <Button
                    variant="outline"
                    className="gap-2 font-display font-semibold border-border hover:border-primary/50 hover:text-primary transition-all duration-200"
                    onClick={() => setShowAllReviews(true)}
                    data-ocid="load-more-reviews-btn"
                  >
                    <MessageSquare className="w-4 h-4" />
                    See All Reviews
                  </Button>
                </div>
              )}
            </motion.section>

            {/* ── Section 7: Related Programs ── */}
            {relatedPrograms.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-display font-bold text-foreground">
                    Related Programs
                  </h2>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => scrollCarousel("left")}
                      className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                      aria-label="Scroll left"
                      data-ocid="related-carousel-prev"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollCarousel("right")}
                      className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                      aria-label="Scroll right"
                      data-ocid="related-carousel-next"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div
                  ref={carouselRef}
                  className="flex gap-4 overflow-x-auto scrollbar-hide pb-2"
                  style={{ scrollSnapType: "x mandatory" }}
                >
                  {relatedPrograms.map((p) => (
                    <div key={p.id} style={{ scrollSnapAlign: "start" }}>
                      <RelatedProgramCard program={p} />
                    </div>
                  ))}
                </div>
              </motion.section>
            )}
          </div>

          {/* ─ Right column (desktop only) ─ */}
          <div className="hidden lg:block">
            <div className="space-y-4">
              {/* Enrollment card */}
              <EnrollCard
                price={program.price}
                originalPrice={program.originalPrice}
                coverImage={program.coverImage}
                lessonCount={totalLessons}
                onEnroll={() => setEnrollModalOpen(true)}
              />

              {/* ── Section 6: Program Details Sidebar ── */}
              <div className="bg-card border border-border rounded-2xl p-5">
                <p className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-4">
                  Program Details
                </p>
                <div className="space-y-3">
                  {programDetails.map(({ icon: Icon, label, value, color }) => (
                    <div
                      key={label}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2 text-sm text-muted-foreground font-body">
                        <Icon className={`w-4 h-4 ${color}`} />
                        {label}
                      </div>
                      <span className="text-sm font-display font-semibold text-foreground">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="bg-card border border-border rounded-2xl p-5">
                <p className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-3">
                  Tags
                </p>
                <div className="flex flex-wrap gap-2">
                  {program.tags.map((tag) => (
                    <Badge
                      key={`tag-${tag}`}
                      variant="outline"
                      className="text-xs font-body capitalize border-border text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors cursor-pointer"
                    >
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Includes */}
              <div className="bg-muted/30 border border-border rounded-2xl p-5">
                <p className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-3">
                  Includes
                </p>
                <ul className="space-y-2">
                  {program.includes.map((item) => (
                    <li
                      key={`inc-${item}`}
                      className="flex items-center gap-2 text-sm font-body text-muted-foreground"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
