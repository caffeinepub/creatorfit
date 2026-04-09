import ProgressBar from "@/components/ui/ProgressBar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  MOCK_ACTIVITY,
  MOCK_DASHBOARD_STATS,
  MOCK_PROGRAMS,
  MOCK_UPCOMING_SESSIONS,
  MOCK_USER_PROGRESS,
} from "@/types";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  LayoutDashboard,
  LogOut,
  Medal,
  Settings,
  Star,
  Timer,
  Trophy,
  UserCircle,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────

const USER = {
  name: "Alex Johnson",
  email: "alex@email.com",
  avatar: "https://randomuser.me/api/portraits/men/32.jpg",
};

const ACTIVITY_STYLES: Record<
  string,
  { icon: React.ElementType; color: string; bg: string; border: string }
> = {
  session_complete: {
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  streak: {
    icon: Flame,
    color: "text-secondary",
    bg: "bg-secondary/10",
    border: "border-secondary/20",
  },
  achievement: {
    icon: Trophy,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  enrollment: {
    icon: Zap,
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
  },
  review: {
    icon: Star,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
  },
};

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

// ─── Nav items ────────────────────────────────────────────────────────────────

type NavItem = {
  id: string;
  label: string;
  icon: React.ElementType;
  path: "/dashboard" | "/explore" | "/signin";
};

const NAV_ITEMS: NavItem[] = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  { id: "programs", label: "My Programs", icon: BookOpen, path: "/explore" },
  { id: "progress", label: "Progress", icon: Medal, path: "/dashboard" },
  {
    id: "achievements",
    label: "Achievements",
    icon: Trophy,
    path: "/dashboard",
  },
  { id: "settings", label: "Settings", icon: Settings, path: "/dashboard" },
];

const BOTTOM_NAV: NavItem[] = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  { id: "programs", label: "Programs", icon: BookOpen, path: "/explore" },
  { id: "progress", label: "Progress", icon: Medal, path: "/dashboard" },
  { id: "profile", label: "Profile", icon: UserCircle, path: "/dashboard" },
];

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar({ activeNav }: { activeNav: string }) {
  return (
    <aside
      className="hidden lg:flex flex-col w-[280px] shrink-0 fixed left-0 top-0 h-full bg-card border-r border-border z-30 overflow-hidden"
      data-ocid="dashboard-sidebar"
    >
      {/* Logo */}
      <div className="px-6 py-5 border-b border-border flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
          <Flame className="w-4 h-4 text-primary" />
        </div>
        <span className="font-display font-bold text-foreground text-lg tracking-tight">
          CreatorFit
        </span>
      </div>

      {/* User profile block */}
      <div className="px-5 py-5 border-b border-border">
        <div className="flex items-center gap-3.5">
          <div className="relative shrink-0">
            <img
              src={USER.avatar}
              alt={USER.name}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/40"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-card" />
          </div>
          <div className="min-w-0">
            <p className="font-display font-bold text-foreground text-sm leading-tight truncate">
              {USER.name}
            </p>
            <p className="text-[11px] text-muted-foreground font-body mt-0.5 truncate">
              {USER.email}
            </p>
          </div>
        </div>

        {/* Streak chip */}
        <div className="mt-3.5 flex items-center gap-2 bg-secondary/10 border border-secondary/25 rounded-lg px-3 py-2">
          <Flame className="w-4 h-4 text-secondary shrink-0 animate-pulse" />
          <span className="font-display font-bold text-foreground text-sm">
            {MOCK_DASHBOARD_STATS.currentStreak} Day Streak
          </span>
          <Badge className="ml-auto text-[9px] px-1.5 py-0.5 bg-secondary/20 text-secondary border border-secondary/30 hover:bg-secondary/20 font-body font-bold">
            🔥 ON FIRE
          </Badge>
        </div>
      </div>

      {/* Navigation */}
      <nav
        className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto"
        aria-label="Dashboard navigation"
      >
        {NAV_ITEMS.map((item) => {
          const active = item.id === activeNav;
          return (
            <Link
              key={item.id}
              to={item.path}
              className={[
                "flex items-center gap-3 px-3 py-2.5 rounded-xl font-body text-sm transition-all duration-200 group",
                active
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              ].join(" ")}
              data-ocid={`sidebar-nav-${item.id}`}
            >
              <item.icon
                className={[
                  "w-4 h-4 shrink-0 transition-colors duration-200",
                  active ? "text-primary" : "group-hover:text-foreground",
                ].join(" ")}
              />
              <span className="font-medium">{item.label}</span>
              {active && (
                <ChevronRight className="w-3.5 h-3.5 ml-auto text-primary/60" />
              )}
            </Link>
          );
        })}

        <Separator className="my-3 bg-border" />

        <Link
          to="/signin"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-body text-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all duration-200 group"
          data-ocid="sidebar-logout"
        >
          <LogOut className="w-4 h-4 shrink-0 group-hover:text-destructive transition-colors" />
          <span className="font-medium">Sign Out</span>
        </Link>
      </nav>

      {/* Weekly goal */}
      <div className="p-4 border-t border-border">
        <div className="bg-muted/50 rounded-xl p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-body font-semibold text-foreground">
              Weekly Goal
            </p>
            <span className="text-xs font-display font-bold text-primary">
              {MOCK_DASHBOARD_STATS.weeklyGoalPercent}%
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${MOCK_DASHBOARD_STATS.weeklyGoalPercent}%` }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            />
          </div>
          <p className="text-[10px] text-muted-foreground font-body mt-1.5">
            {MOCK_DASHBOARD_STATS.totalSessions} sessions this month
          </p>
        </div>
      </div>
    </aside>
  );
}

// ─── Mobile Top Bar ───────────────────────────────────────────────────────────

function MobileTopBar() {
  return (
    <header className="lg:hidden sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-primary/20 flex items-center justify-center">
          <Flame className="w-3.5 h-3.5 text-primary" />
        </div>
        <span className="font-display font-bold text-foreground text-base">
          CreatorFit
        </span>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 bg-secondary/10 border border-secondary/25 rounded-full px-2.5 py-1">
          <Flame className="w-3.5 h-3.5 text-secondary" />
          <span className="text-xs font-display font-bold text-foreground">
            {MOCK_DASHBOARD_STATS.currentStreak}
          </span>
        </div>
        <button
          type="button"
          className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-primary/30 shrink-0"
          aria-label="User profile"
          data-ocid="mobile-user-avatar"
        >
          <img
            src={USER.avatar}
            alt={USER.name}
            className="w-full h-full object-cover"
          />
        </button>
      </div>
    </header>
  );
}

// ─── Mobile Bottom Nav ────────────────────────────────────────────────────────

function MobileBottomNav({ activeNav }: { activeNav: string }) {
  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 flex bg-card border-t border-border"
      aria-label="Mobile navigation"
    >
      {BOTTOM_NAV.map((item) => {
        const active = item.id === activeNav;
        return (
          <Link
            key={item.id}
            to={item.path}
            className={[
              "flex-1 flex flex-col items-center justify-center py-2.5 gap-0.5 text-[10px] font-body transition-colors duration-200",
              active
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            ].join(" ")}
            data-ocid={`mobile-nav-${item.id}`}
          >
            <item.icon className={`w-5 h-5 ${active ? "text-primary" : ""}`} />
            <span className="font-medium">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

// ─── Metric Card ─────────────────────────────────────────────────────────────

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: React.ElementType;
  trend?: string;
  trendUp?: boolean;
  accentClass: string;
  delay: number;
}

function MetricCard({
  label,
  value,
  icon: Icon,
  trend,
  trendUp,
  accentClass,
  delay,
}: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className={`relative bg-card rounded-2xl p-5 border overflow-hidden group hover:shadow-lg transition-all duration-300 ${accentClass}`}
      data-ocid={`metric-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-body font-semibold text-muted-foreground uppercase tracking-widest mb-2">
            {label}
          </p>
          <p className="text-3xl font-display font-bold text-foreground leading-none">
            {value}
          </p>
          {trend && (
            <p
              className={`text-[11px] font-body mt-1.5 ${trendUp ? "text-emerald-400" : "text-muted-foreground"}`}
            >
              {trend}
            </p>
          )}
        </div>
        <div className="p-2.5 rounded-xl bg-muted/60 shrink-0 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-5 h-5 text-muted-foreground" />
        </div>
      </div>
    </motion.div>
  );
}

// ─── Continue Learning Card ───────────────────────────────────────────────────

function ContinueLearningCard({
  prog,
  index,
}: {
  prog: (typeof MOCK_USER_PROGRESS)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className="flex-none w-[300px] sm:w-[340px] lg:w-auto snap-start bg-card rounded-2xl border border-border overflow-hidden group hover:border-primary/40 transition-all duration-300"
      data-ocid={`continue-card-${prog.programId}`}
    >
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img
          src={prog.coverImage}
          alt={prog.programTitle}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <p className="text-xs font-body font-semibold text-white/90">
            {prog.sessionsCompleted}/{prog.totalSessions} sessions
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/40">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-700"
            style={{ width: `${prog.progressPercent}%` }}
          />
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-display font-bold text-foreground text-sm leading-snug line-clamp-1 group-hover:text-primary transition-colors duration-200">
            {prog.programTitle}
          </h3>
          <p className="text-xs text-muted-foreground font-body mt-0.5">
            by {prog.creatorName}
          </p>
        </div>

        <ProgressBar
          value={prog.progressPercent}
          showPercent
          size="md"
          variant="gradient"
          animated
        />

        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] text-muted-foreground font-body truncate">
            Last: {prog.lastActivityDate}
          </span>
          <Button
            size="sm"
            className="h-7 px-4 text-xs font-body font-bold bg-primary hover:bg-primary/85 text-primary-foreground shrink-0 transition-all duration-200"
            data-ocid={`continue-btn-${prog.programId}`}
          >
            Continue
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Upcoming Session Row ─────────────────────────────────────────────────────

function SessionRow({
  session,
  index,
}: {
  session: (typeof MOCK_UPCOMING_SESSIONS)[0];
  index: number;
}) {
  const isLive = session.type === "live";
  const isGroup = session.type === "group";
  const [day, time] = session.scheduledAt.split(" at ");
  const borderColor = isLive
    ? "border-l-emerald-500"
    : isGroup
      ? "border-l-primary"
      : "border-l-border";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
      className={`flex items-center gap-3 lg:gap-4 bg-card border border-border border-l-4 ${borderColor} rounded-xl p-4 hover:bg-muted/20 transition-all duration-200`}
      data-ocid={`session-row-${session.id}`}
    >
      {/* Date block */}
      <div className="shrink-0 text-center min-w-[64px] bg-muted/50 rounded-lg px-2 py-2">
        <p className="text-[9px] font-body font-bold text-muted-foreground uppercase tracking-wider leading-tight">
          {day}
        </p>
        <p className="text-xs font-display font-bold text-foreground mt-0.5">
          {time}
        </p>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display font-bold text-sm text-foreground leading-snug line-clamp-1">
            {session.title}
          </h3>
          {isLive && (
            <span className="text-[9px] font-body font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 rounded-full animate-pulse shrink-0">
              LIVE
            </span>
          )}
          {isGroup && (
            <span className="text-[9px] font-body font-bold text-primary bg-primary/15 border border-primary/30 px-1.5 py-0.5 rounded-full shrink-0">
              GROUP
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground font-body mt-0.5 truncate">
          {session.programTitle} · {session.creatorName}
        </p>
        <div className="flex items-center gap-3 mt-1">
          <span className="flex items-center gap-1 text-[10px] text-muted-foreground font-body">
            <Clock className="w-3 h-3" />
            {session.durationMinutes} min
          </span>
          <span className="flex items-center gap-1 text-[10px] text-muted-foreground font-body">
            <Users className="w-3 h-3" />
            8/20 spots
          </span>
        </div>
      </div>

      {/* CTA */}
      <div className="shrink-0">
        {isLive ? (
          <Button
            size="sm"
            className="h-8 px-4 text-xs font-body font-bold bg-emerald-500 hover:bg-emerald-500/85 text-black transition-all duration-200"
            data-ocid={`join-btn-${session.id}`}
          >
            Join
          </Button>
        ) : index === 0 ? (
          <Button
            size="sm"
            className="h-8 px-4 text-xs font-body font-bold bg-primary hover:bg-primary/85 text-primary-foreground transition-all duration-200"
            data-ocid={`start-btn-${session.id}`}
          >
            Start
          </Button>
        ) : (
          <Button
            variant="outline"
            size="sm"
            className="h-8 px-4 text-xs font-body border-border hover:border-primary/50 hover:text-primary transition-all duration-200"
            data-ocid={`replay-btn-${session.id}`}
          >
            Replay
          </Button>
        )}
      </div>
    </motion.div>
  );
}

// ─── Activity Item ────────────────────────────────────────────────────────────

function ActivityRow({
  item,
  index,
}: { item: (typeof MOCK_ACTIVITY)[0]; index: number }) {
  const style = ACTIVITY_STYLES[item.type] ?? ACTIVITY_STYLES.session_complete;
  const Icon = style.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="flex items-start gap-3 px-4 py-3 hover:bg-muted/20 transition-colors duration-200"
      data-ocid={`activity-${item.id}`}
    >
      <div
        className={`mt-0.5 p-2 rounded-xl border ${style.bg} ${style.border} shrink-0`}
      >
        <Icon className={`w-3.5 h-3.5 ${style.color}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-body text-foreground leading-snug line-clamp-1">
          {item.description}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <p className="text-[11px] text-muted-foreground font-body">
            {item.timestamp}
          </p>
          {item.xp && (
            <span className="text-[10px] font-body font-bold text-primary">
              +{item.xp} XP
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Recommended Program Card ─────────────────────────────────────────────────

function RecommendedCard({
  program,
  index,
}: {
  program: (typeof MOCK_PROGRAMS)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
    >
      <Link
        to="/program/$programId"
        params={{ programId: program.id }}
        className="group flex gap-3 items-center p-3 rounded-xl hover:bg-muted/40 border border-transparent hover:border-border transition-all duration-200"
        data-ocid={`recommended-${program.id}`}
      >
        <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-muted">
          <img
            src={program.coverImage}
            alt={program.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-400"
            loading="lazy"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-display font-bold text-foreground text-sm leading-snug line-clamp-1 group-hover:text-primary transition-colors duration-200">
            {program.title}
          </h4>
          <p className="text-[11px] text-muted-foreground font-body mt-0.5 truncate">
            {program.creatorName}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-0.5">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-[10px] font-body font-semibold text-foreground">
                {program.rating}
              </span>
            </div>
            <span className="text-[10px] text-muted-foreground font-body">
              ${program.price}
            </span>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors duration-200" />
      </Link>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const [activeNav] = useState("overview");
  const stats = MOCK_DASHBOARD_STATS;
  const recommendedPrograms = MOCK_PROGRAMS.filter((p) => p.featured).slice(
    0,
    4,
  );

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeNav={activeNav} />

      {/* Main content — offset by sidebar width on desktop */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-[280px]">
        <MobileTopBar />

        <ScrollArea className="flex-1">
          <div className="px-4 lg:px-8 pt-6 pb-24 lg:pb-10 space-y-8 max-w-5xl w-full">
            {/* ── Section 1: Welcome + Metrics ─────────────────────────────── */}
            <motion.section
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <div className="mb-6">
                <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground leading-tight">
                  {getGreeting()}, Alex! 👋
                </h1>
                <p className="text-muted-foreground font-body mt-1 text-sm lg:text-base">
                  Welcome back. You have{" "}
                  <span className="text-primary font-semibold">
                    {MOCK_UPCOMING_SESSIONS.length} sessions
                  </span>{" "}
                  lined up this week.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 lg:gap-4">
                <MetricCard
                  label="Programs Enrolled"
                  value={stats.programsEnrolled}
                  icon={BookOpen}
                  trend="This month"
                  trendUp={false}
                  accentClass="border-t-2 border-t-primary border-border"
                  delay={0.1}
                />
                <MetricCard
                  label="Total Hours"
                  value={`${stats.totalHours}h`}
                  icon={Timer}
                  trend="+12h this week"
                  trendUp={true}
                  accentClass="border-t-2 border-t-accent border-border"
                  delay={0.2}
                />
                <MetricCard
                  label="Current Streak"
                  value={`${stats.currentStreak}🔥`}
                  icon={Flame}
                  trend={`Personal best: ${stats.longestStreak} days`}
                  trendUp={false}
                  accentClass="border-t-2 border-t-secondary border-border"
                  delay={0.3}
                />
              </div>
            </motion.section>

            {/* ── Section 2: Continue Learning ─────────────────────────────── */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-foreground text-xl">
                  Continue Learning
                </h2>
                <Link
                  to="/explore"
                  className="text-sm text-primary font-body hover:text-primary/80 transition-colors flex items-center gap-1"
                  data-ocid="continue-view-all"
                >
                  View all <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none lg:grid lg:grid-cols-3 lg:overflow-visible">
                {MOCK_USER_PROGRESS.map((prog, i) => (
                  <ContinueLearningCard
                    key={prog.programId}
                    prog={prog}
                    index={i}
                  />
                ))}
              </div>
            </section>

            {/* ── Section 3: Upcoming Sessions ─────────────────────────────── */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-foreground text-xl">
                  Upcoming Sessions
                </h2>
                <span className="text-[11px] font-body text-muted-foreground">
                  {MOCK_UPCOMING_SESSIONS.length} scheduled
                </span>
              </div>

              <div className="space-y-2.5">
                {MOCK_UPCOMING_SESSIONS.slice(0, 4).map((session, i) => (
                  <SessionRow key={session.id} session={session} index={i} />
                ))}
              </div>

              {MOCK_UPCOMING_SESSIONS.length > 4 && (
                <button
                  type="button"
                  className="mt-3 w-full py-2.5 text-sm text-primary font-body font-medium hover:text-primary/80 transition-colors flex items-center justify-center gap-1.5"
                  data-ocid="view-all-sessions"
                >
                  View all {MOCK_UPCOMING_SESSIONS.length} sessions
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </section>

            {/* ── Section 4 + 5: Activity + Recommended grid ───────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* Recent Activity */}
              <section className="lg:col-span-3">
                <h2 className="font-display font-bold text-foreground text-xl mb-4">
                  Recent Activity
                </h2>
                <div className="bg-card border border-border rounded-2xl overflow-hidden divide-y divide-border">
                  {MOCK_ACTIVITY.map((item, i) => (
                    <ActivityRow key={item.id} item={item} index={i} />
                  ))}
                </div>
              </section>

              {/* Recommended For You */}
              <section className="lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display font-bold text-foreground text-xl">
                    Recommended
                  </h2>
                  <Link
                    to="/explore"
                    className="text-xs text-primary font-body hover:text-primary/80 transition-colors flex items-center gap-0.5"
                    data-ocid="explore-all-link"
                  >
                    Explore All <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>

                <div className="bg-card border border-border rounded-2xl overflow-hidden divide-y divide-border">
                  {recommendedPrograms.map((program, i) => (
                    <RecommendedCard
                      key={program.id}
                      program={program}
                      index={i}
                    />
                  ))}
                </div>

                {/* XP total */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="mt-4 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                    <Medal className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-foreground text-sm">
                      {stats.xpTotal.toLocaleString()} XP Earned
                    </p>
                    <p className="text-[11px] text-muted-foreground font-body mt-0.5">
                      {stats.programsCompleted} program
                      {stats.programsCompleted !== 1 ? "s" : ""} completed
                    </p>
                  </div>
                </motion.div>
              </section>
            </div>
          </div>
        </ScrollArea>

        <MobileBottomNav activeNav={activeNav} />
      </div>
    </div>
  );
}
