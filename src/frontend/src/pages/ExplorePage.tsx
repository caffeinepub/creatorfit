import CreatorCard from "@/components/ui/CreatorCard";
import ProgramCard from "@/components/ui/ProgramCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { type Category, MOCK_CREATORS, MOCK_PROGRAMS } from "@/types";
import {
  BookOpen,
  ChevronDown,
  Filter,
  Search,
  SlidersHorizontal,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

type Tab = "creators" | "programs";
type SortOption = "trending" | "popular" | "newest" | "top-rated";

const CATEGORIES: Array<Category | "All"> = [
  "All",
  "Strength",
  "HIIT",
  "Yoga",
  "Nutrition",
  "Boxing",
  "Running",
  "Mindfulness",
  "Mobility",
  "Pilates",
  "Cycling",
];

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "trending", label: "Trending" },
  { value: "popular", label: "Most Popular" },
  { value: "newest", label: "Newest" },
  { value: "top-rated", label: "Top Rated" },
];

const PAGE_SIZE = 12;

function sortCreators(creators: typeof MOCK_CREATORS, sort: SortOption) {
  return [...creators].sort((a, b) => {
    if (sort === "popular") return b.followerCount - a.followerCount;
    if (sort === "top-rated") return b.rating - a.rating;
    if (sort === "trending") return b.reviewCount - a.reviewCount;
    return b.programCount - a.programCount;
  });
}

function sortPrograms(programs: typeof MOCK_PROGRAMS, sort: SortOption) {
  return [...programs].sort((a, b) => {
    if (sort === "popular") return b.enrolledCount - a.enrolledCount;
    if (sort === "top-rated") return b.rating - a.rating;
    if (sort === "trending") return b.reviewCount - a.reviewCount;
    return b.price - a.price;
  });
}

// ─── Category Chips ───────────────────────────────────────────────────────────

interface CategoryChipsProps {
  activeCategory: Category | "All";
  onCategoryChange: (cat: Category | "All") => void;
  layout?: "row" | "grid";
}

function CategoryChips({
  activeCategory,
  onCategoryChange,
  layout = "row",
}: CategoryChipsProps) {
  return (
    <div
      className={
        layout === "grid"
          ? "grid grid-cols-2 gap-2"
          : "flex items-center gap-2 overflow-x-auto scrollbar-none pb-0.5"
      }
    >
      {CATEGORIES.map((cat) => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onCategoryChange(cat)}
            aria-pressed={isActive}
            data-ocid={`filter-chip-${cat.toLowerCase()}`}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-body font-medium whitespace-nowrap transition-all duration-200 shrink-0 ${
              isActive
                ? "bg-primary text-primary-foreground shadow-[0_0_12px_oklch(0.69_0.28_311_/_0.4)]"
                : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground border border-border"
            }`}
          >
            {cat}
            {isActive && cat !== "All" && (
              <X className="w-3 h-3 ml-0.5 opacity-80" aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  );
}

// ─── Empty State ─────────────────────────────────────────────────────────────

interface EmptyStateProps {
  tab: Tab;
  onClearFilters: () => void;
}

function EmptyState({ tab, onClearFilters }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-24 text-center"
      data-ocid="empty-state"
    >
      <div className="w-20 h-20 rounded-2xl bg-muted/60 border border-border flex items-center justify-center mb-5">
        <Search className="w-9 h-9 text-muted-foreground" />
      </div>
      <h3 className="font-display font-bold text-xl text-foreground mb-2">
        No {tab === "creators" ? "creators" : "programs"} found
      </h3>
      <p className="text-muted-foreground font-body text-sm mb-6 max-w-xs leading-relaxed">
        Try adjusting your filters or search to discover more amazing{" "}
        {tab === "creators" ? "coaches" : "programs"}.
      </p>
      <Button
        variant="outline"
        onClick={onClearFilters}
        className="border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground"
        data-ocid="empty-state-clear"
      >
        Clear all filters
      </Button>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [sortOption, setSortOption] = useState<SortOption>("trending");
  const [activeTab, setActiveTab] = useState<Tab>("creators");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [creatorsPage, setCreatorsPage] = useState(1);
  const [programsPage, setProgramsPage] = useState(1);

  const filteredCreators = useMemo(() => {
    let list = MOCK_CREATORS;
    if (activeCategory !== "All") {
      list = list.filter((c) =>
        c.categories.includes(activeCategory as Category),
      );
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.shortBio.toLowerCase().includes(q) ||
          c.categories.some((cat) => cat.toLowerCase().includes(q)),
      );
    }
    return sortCreators(list, sortOption);
  }, [searchQuery, activeCategory, sortOption]);

  const filteredPrograms = useMemo(() => {
    let list = MOCK_PROGRAMS;
    if (activeCategory !== "All") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    return sortPrograms(list, sortOption);
  }, [searchQuery, activeCategory, sortOption]);

  // Reset pagination when filters change
  const visibleCreators = filteredCreators.slice(0, creatorsPage * PAGE_SIZE);
  const visiblePrograms = filteredPrograms.slice(0, programsPage * PAGE_SIZE);

  const hasMoreCreators = visibleCreators.length < filteredCreators.length;
  const hasMorePrograms = visiblePrograms.length < filteredPrograms.length;

  const hasActiveFilter = activeCategory !== "All" || searchQuery.trim() !== "";

  function clearFilters() {
    setSearchQuery("");
    setActiveCategory("All");
    setSortOption("trending");
    setCreatorsPage(1);
    setProgramsPage(1);
  }

  function handleCategoryChange(cat: Category | "All") {
    setActiveCategory(cat);
    setCreatorsPage(1);
    setProgramsPage(1);
  }

  function handleTabChange(tab: Tab) {
    setActiveTab(tab);
  }

  return (
    <div className="min-h-screen bg-background">
      {/* ── Page Hero ──────────────────────────────────────────────────────── */}
      <section className="relative bg-card border-b border-border overflow-hidden">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.69 0.28 311 / 0.8) 1px, transparent 1px), linear-gradient(90deg, oklch(0.69 0.28 311 / 0.8) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-0 left-1/4 w-96 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-64 h-28 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-18">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-display font-bold uppercase tracking-widest mb-5">
              <Zap className="w-3 h-3" />
              Discover & Transform
            </div>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight tracking-tight mb-4">
              Discover Amazing{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Creators & Programs
              </span>
            </h1>
            <p className="font-body text-muted-foreground text-lg leading-relaxed">
              Find elite coaches and programs tailored to your goals — from
              strength and HIIT to mindfulness and nutrition.
            </p>

            {/* Hero stats */}
            <div className="flex items-center justify-center gap-8 mt-8">
              {[
                { icon: Users, value: "20+", label: "Elite Creators" },
                { icon: BookOpen, value: "24+", label: "Programs" },
                { icon: Zap, value: "200K+", label: "Students" },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex flex-col items-center gap-1">
                  <Icon className="w-4 h-4 text-primary mb-0.5" />
                  <span className="font-display font-black text-2xl text-foreground">
                    {value}
                  </span>
                  <span className="text-xs text-muted-foreground font-body">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Sticky Controls Bar ─────────────────────────────────────────────── */}
      <div className="sticky top-0 z-30 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top row: tabs + search + sort + mobile filter */}
          <div className="flex items-center gap-3 py-3">
            {/* Tab switcher */}
            <div
              className="inline-flex bg-muted rounded-xl p-1 gap-1 shrink-0"
              role="tablist"
              aria-label="Content type"
            >
              <button
                role="tab"
                aria-selected={activeTab === "creators"}
                type="button"
                onClick={() => handleTabChange("creators")}
                data-ocid="tab-creators"
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-display font-bold transition-all duration-200 ${
                  activeTab === "creators"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Creators</span>
                <span className="text-xs opacity-70">
                  ({filteredCreators.length})
                </span>
              </button>
              <button
                role="tab"
                aria-selected={activeTab === "programs"}
                type="button"
                onClick={() => handleTabChange("programs")}
                data-ocid="tab-programs"
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-display font-bold transition-all duration-200 ${
                  activeTab === "programs"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Programs</span>
                <span className="text-xs opacity-70">
                  ({filteredPrograms.length})
                </span>
              </button>
            </div>

            {/* Search */}
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <Input
                type="text"
                placeholder="Search creators, programs..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCreatorsPage(1);
                  setProgramsPage(1);
                }}
                className="pl-10 pr-10 bg-muted/50 border-border focus:border-primary focus:ring-1 focus:ring-primary font-body h-10 text-sm"
                data-ocid="explore-search-input"
                aria-label="Search creators and programs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setCreatorsPage(1);
                    setProgramsPage(1);
                  }}
                  aria-label="Clear search"
                  data-ocid="search-clear-btn"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort */}
            <Select
              value={sortOption}
              onValueChange={(v) => setSortOption(v as SortOption)}
            >
              <SelectTrigger
                className="w-[130px] shrink-0 h-10 bg-muted/50 border-border font-body text-sm hidden sm:flex"
                data-ocid="sort-select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map((opt) => (
                  <SelectItem
                    key={opt.value}
                    value={opt.value}
                    className="font-body text-sm"
                  >
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Mobile filters button */}
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="sm:hidden shrink-0 h-10 w-10 border-border relative"
                  data-ocid="mobile-filters-btn"
                  aria-label="Open filters"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  {hasActiveFilter && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-primary rounded-full" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent
                side="bottom"
                className="bg-card border-border p-6 rounded-t-2xl max-h-[80vh] overflow-y-auto"
              >
                <SheetHeader className="mb-5">
                  <SheetTitle className="font-display font-bold text-foreground flex items-center gap-2">
                    <Filter className="w-4 h-4 text-primary" />
                    Filters
                  </SheetTitle>
                </SheetHeader>

                {/* Mobile sort */}
                <div className="mb-5">
                  <p className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-3">
                    Sort By
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSortOption(opt.value)}
                        className={`px-3 py-2 rounded-lg text-sm font-body font-medium transition-all duration-200 text-left ${
                          sortOption === opt.value
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile categories */}
                <div className="mb-5">
                  <p className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-3">
                    Categories
                  </p>
                  <CategoryChips
                    activeCategory={activeCategory}
                    onCategoryChange={(cat) => {
                      handleCategoryChange(cat);
                      setMobileFiltersOpen(false);
                    }}
                    layout="grid"
                  />
                </div>

                {hasActiveFilter && (
                  <Button
                    variant="outline"
                    className="w-full border-border"
                    onClick={() => {
                      clearFilters();
                      setMobileFiltersOpen(false);
                    }}
                  >
                    Clear All Filters
                  </Button>
                )}
              </SheetContent>
            </Sheet>
          </div>

          {/* Bottom row: category chips (desktop) */}
          <div className="hidden sm:block pb-3">
            <CategoryChips
              activeCategory={activeCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>
        </div>
      </div>

      {/* ── Content Area ───────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Results count + active filters */}
        <div className="flex items-center justify-between mb-5 gap-3 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap min-w-0">
            <p
              className="text-sm text-muted-foreground font-body"
              data-ocid="results-count"
            >
              Showing{" "}
              <span className="text-foreground font-semibold">
                {activeTab === "creators"
                  ? Math.min(visibleCreators.length, filteredCreators.length)
                  : Math.min(visiblePrograms.length, filteredPrograms.length)}
              </span>{" "}
              of{" "}
              <span className="text-foreground font-semibold">
                {activeTab === "creators"
                  ? filteredCreators.length
                  : filteredPrograms.length}
              </span>{" "}
              {activeTab === "creators" ? "creators" : "programs"}
            </p>

            {activeCategory !== "All" && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-display font-bold">
                {activeCategory}
                <button
                  type="button"
                  onClick={() => handleCategoryChange("All")}
                  aria-label={`Remove ${activeCategory} filter`}
                  data-ocid="active-filter-chip"
                  className="hover:opacity-70 transition-opacity"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs text-muted-foreground hover:text-foreground font-body transition-colors underline-offset-2 hover:underline flex items-center gap-1"
              data-ocid="clear-all-filters"
            >
              <X className="w-3 h-3" />
              Clear all
            </button>
          )}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          {activeTab === "creators" ? (
            filteredCreators.length === 0 ? (
              <EmptyState tab="creators" onClearFilters={clearFilters} />
            ) : (
              <motion.div
                key="creators-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
                  data-ocid="creators-grid"
                >
                  {visibleCreators.map((creator, i) => (
                    <motion.div
                      key={creator.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: Math.min(i, 11) * 0.04,
                      }}
                    >
                      <CreatorCard creator={creator} />
                    </motion.div>
                  ))}
                </div>

                {hasMoreCreators && (
                  <div className="flex justify-center mt-10">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setCreatorsPage((p) => p + 1)}
                      className="border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground gap-2 font-display font-bold px-8"
                      data-ocid="load-more-creators"
                    >
                      <ChevronDown className="w-4 h-4" />
                      Load More Creators
                      <span className="text-xs opacity-70">
                        ({filteredCreators.length - visibleCreators.length}{" "}
                        more)
                      </span>
                    </Button>
                  </div>
                )}
              </motion.div>
            )
          ) : filteredPrograms.length === 0 ? (
            <EmptyState tab="programs" onClearFilters={clearFilters} />
          ) : (
            <motion.div
              key="programs-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div
                className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
                data-ocid="programs-grid"
              >
                {visiblePrograms.map((program, i) => (
                  <motion.div
                    key={program.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: Math.min(i, 11) * 0.04,
                    }}
                  >
                    <ProgramCard program={program} />
                  </motion.div>
                ))}
              </div>

              {hasMorePrograms && (
                <div className="flex justify-center mt-10">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setProgramsPage((p) => p + 1)}
                    className="border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground gap-2 font-display font-bold px-8"
                    data-ocid="load-more-programs"
                  >
                    <ChevronDown className="w-4 h-4" />
                    Load More Programs
                    <span className="text-xs opacity-70">
                      ({filteredPrograms.length - visiblePrograms.length} more)
                    </span>
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
