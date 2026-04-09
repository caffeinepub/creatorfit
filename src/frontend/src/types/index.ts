export type Category =
  | "Strength"
  | "HIIT"
  | "Yoga"
  | "Nutrition"
  | "Boxing"
  | "Running"
  | "Mindfulness"
  | "Mobility"
  | "Pilates"
  | "Cycling";

export type Difficulty =
  | "Beginner"
  | "Intermediate"
  | "Advanced"
  | "All Levels";

export interface SocialLinks {
  instagram?: string;
  youtube?: string;
  tiktok?: string;
  twitter?: string;
  website?: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  billingPeriod: "month" | "one-time";
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface Creator {
  id: string;
  name: string;
  slug: string;
  handle: string;
  headline: string;
  bio: string;
  shortBio: string;
  avatar: string;
  coverImage: string;
  categories: Category[];
  credentials: string[];
  followerCount: number;
  programCount: number;
  rating: number;
  reviewCount: number;
  verified: boolean;
  featured: boolean;
  topProgram: string;
  location: string;
  socialLinks: SocialLinks;
  pricingTiers?: PricingTier[];
  joinedDate: string;
  totalStudents: number;
}

export interface CurriculumModule {
  week: number;
  title: string;
  description: string;
  lessons: string[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  programId?: string;
  creatorId?: string;
  rating: number;
  text: string;
  date: string;
  helpful: number;
  verified: boolean;
}

export interface Program {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  creatorId: string;
  creatorName: string;
  creatorAvatar: string;
  coverImage: string;
  category: Category;
  difficulty: Difficulty;
  durationWeeks: number;
  sessionsPerWeek: number;
  sessionDurationMinutes: number;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  enrolledCount: number;
  featured: boolean;
  tags: string[];
  includes: string[];
  outcomes: string[];
  curriculum: CurriculumModule[];
  reviews?: Review[];
}

export interface Testimonial {
  id: string;
  userName: string;
  userAvatar: string;
  programTitle: string;
  creatorName: string;
  rating: number;
  text: string;
  date: string;
  metric?: string;
  metricLabel?: string;
  transformationBefore?: string;
  transformationAfter?: string;
}

export interface UserProgress {
  programId: string;
  programTitle: string;
  creatorName: string;
  coverImage: string;
  progressPercent: number;
  sessionsCompleted: number;
  totalSessions: number;
  lastActivityDate: string;
  streak: number;
}

export interface UpcomingSession {
  id: string;
  title: string;
  programTitle: string;
  creatorName: string;
  creatorAvatar: string;
  scheduledAt: string;
  durationMinutes: number;
  type: "live" | "recorded" | "group";
  thumbnailUrl: string;
}

export interface ActivityItem {
  id: string;
  type: "session_complete" | "streak" | "achievement" | "enrollment" | "review";
  title: string;
  description: string;
  timestamp: string;
  icon?: string;
  xp?: number;
}

export interface DashboardStats {
  totalSessions: number;
  currentStreak: number;
  longestStreak: number;
  totalHours: number;
  programsEnrolled: number;
  programsCompleted: number;
  weeklyGoalPercent: number;
  xpTotal: number;
}

export const CATEGORY_COLORS: Record<Category, string> = {
  Strength: "bg-primary/20 text-primary border-primary/30",
  HIIT: "bg-secondary/20 text-secondary border-secondary/30",
  Yoga: "bg-accent/20 text-accent border-accent/30",
  Nutrition: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Boxing: "bg-red-500/20 text-red-400 border-red-500/30",
  Running: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Mindfulness: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  Mobility: "bg-teal-500/20 text-teal-400 border-teal-500/30",
  Pilates: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  Cycling: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
};

export const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  Beginner: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Intermediate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Advanced: "bg-red-500/20 text-red-400 border-red-500/30",
  "All Levels": "bg-accent/20 text-accent border-accent/30",
};

export function formatFollowers(count: number): string {
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return count.toString();
}

export function formatPrice(price: number): string {
  if (price === 0) return "Free";
  return `$${price}`;
}

// Re-export mock data from data/mockData so existing imports from "@/types" still work
export {
  MOCK_CREATORS,
  MOCK_PROGRAMS,
  MOCK_TESTIMONIALS,
  MOCK_USER_PROGRESS,
  MOCK_UPCOMING_SESSIONS,
  MOCK_ACTIVITY,
  MOCK_DASHBOARD_STATS,
  MOCK_REVIEWS,
  getCreatorById,
  getProgramsByCreator,
  getProgramById,
  getFeaturedCreators,
  getFeaturedPrograms,
  getProgramsByCategory,
  searchCreators,
  searchPrograms,
} from "@/data/mockData";
