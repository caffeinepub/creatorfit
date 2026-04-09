import { c as createLucideIcon, u as useParams, r as reactExports, j as jsxRuntimeExports, d as Instagram, Y as Youtube, e as SiTiktok, B as Bell, Z as Zap, L as Link } from "./index-DQmeq7ES.js";
import { G as Globe, S as Share2, C as CategoryBadge, a as Shield, A as Avatar, b as AvatarImage, c as AvatarFallback } from "./avatar-CXlc2r8t.js";
import { P as ProgramCard } from "./ProgramCard-2xeOsyLl.js";
import { A as Award, S as StarRating } from "./StarRating-BbzWCLTt.js";
import { g as getCreatorById, d as getProgramsByCreator, e as MOCK_REVIEWS, b as MOCK_CREATORS, c as Button, f as Badge, B as BookOpen, C as Clock } from "./badge-BvbgK7Yf.js";
import { f as formatFollowers, a as Calendar } from "./index-DoruvdXF.js";
import { S as Star, U as Users } from "./users--m6yNp4H.js";
import { C as CircleCheck } from "./circle-check-RwCzT6sD.js";
import { m as motion } from "./proxy-TrVXSYiJ.js";
import { H as Heart } from "./heart-srt3UdJ6.js";
import { C as ChevronRight } from "./index-CZHe6FWZ.js";
import "./index-BrKDeNFP.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
      key: "j76jl0"
    }
  ],
  ["path", { d: "M22 10v6", key: "1lu8f3" }],
  ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]
];
const GraduationCap = createLucideIcon("graduation-cap", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
];
const Video = createLucideIcon("video", __iconNode);
const MOCK_CLASSES = [
  {
    id: "cls-1",
    title: "Morning Power Hour: Strength + Conditioning",
    datetime: "Mon Apr 14 · 7:00 AM",
    duration: 60,
    capacity: 50,
    enrolled: 42,
    type: "Live",
    level: "Intermediate"
  },
  {
    id: "cls-2",
    title: "HIIT Ignite: 30-Minute Metabolic Blast",
    datetime: "Wed Apr 16 · 6:30 AM",
    duration: 30,
    capacity: 75,
    enrolled: 67,
    type: "Live",
    level: "All Levels"
  },
  {
    id: "cls-3",
    title: "Weekly Q&A + Form Review Session",
    datetime: "Fri Apr 18 · 5:00 PM",
    duration: 60,
    capacity: 100,
    enrolled: 88,
    type: "Q&A",
    level: "All Levels"
  },
  {
    id: "cls-4",
    title: "Lower Body Strength Deep Dive",
    datetime: "Sat Apr 19 · 10:00 AM",
    duration: 75,
    capacity: 40,
    enrolled: 31,
    type: "Live",
    level: "Advanced"
  }
];
const DEFAULT_PRICING_TIERS = [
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
      "Email support"
    ],
    isPopular: false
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
      "Advanced analytics"
    ],
    isPopular: true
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
      "Early access to new content"
    ],
    isPopular: false
  }
];
function CreatorNotFound() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[80vh] flex flex-col items-center justify-center gap-6 px-4 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.4 },
        className: "w-24 h-24 rounded-full bg-muted/50 flex items-center justify-center border border-border",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-10 h-10 text-muted-foreground" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.1 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground mb-3", children: "Creator Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body max-w-sm mx-auto", children: "This creator profile doesn't exist or may have been removed. Explore our community of expert coaches instead." })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.2 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/explore", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "gradient-accent-purple text-primary-foreground border-0 hover:opacity-90 h-11 px-8 font-display",
            "data-ocid": "creator-not-found-cta",
            children: [
              "Browse Creators",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
            ]
          }
        ) })
      }
    )
  ] });
}
function CreatorProfilePage() {
  const { creatorId } = useParams({ from: "/creator/$creatorId" });
  const creator = getCreatorById(creatorId);
  const [activeTab, setActiveTab] = reactExports.useState("programs");
  const [programFilter, setProgramFilter] = reactExports.useState("All");
  const [isFollowing, setIsFollowing] = reactExports.useState(false);
  const carouselRef = reactExports.useRef(null);
  if (!creator) return /* @__PURE__ */ jsxRuntimeExports.jsx(CreatorNotFound, {});
  const creatorPrograms = getProgramsByCreator(creator.id);
  const filteredPrograms = programFilter === "All" ? creatorPrograms : creatorPrograms.filter((p) => p.category === programFilter);
  const pricingTiers = creator.pricingTiers && creator.pricingTiers.length > 0 ? creator.pricingTiers : DEFAULT_PRICING_TIERS;
  const startingPrice = pricingTiers.reduce(
    (min, t) => t.price < min ? t.price : min,
    pricingTiers[0].price
  );
  const creatorReviews = MOCK_REVIEWS.filter((r) => r.creatorId === creator.id);
  const reviewsToShow = creatorReviews.length > 0 ? creatorReviews : MOCK_REVIEWS.slice(0, 5);
  const avgRating = reviewsToShow.reduce((sum, r) => sum + r.rating, 0) / reviewsToShow.length;
  const relatedCreators = MOCK_CREATORS.filter(
    (c) => c.id !== creator.id && c.categories.some((cat) => creator.categories.includes(cat))
  ).slice(0, 4);
  const tabs = [
    { id: "programs", label: "Programs", count: creatorPrograms.length },
    { id: "classes", label: "Live Classes", count: MOCK_CLASSES.length },
    { id: "about", label: "About" },
    { id: "reviews", label: "Reviews", count: creator.reviewCount }
  ];
  const filters = [
    "All",
    ...Array.from(new Set(creatorPrograms.map((p) => p.category)))
  ];
  const socialLinks = [
    creator.socialLinks.instagram && {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "w-4 h-4" }),
      label: `@${creator.socialLinks.instagram}`,
      href: `https://instagram.com/${creator.socialLinks.instagram}`,
      color: "text-pink-400",
      ocid: "creator-social-instagram"
    },
    creator.socialLinks.youtube && {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { className: "w-4 h-4" }),
      label: creator.socialLinks.youtube,
      href: `https://youtube.com/@${creator.socialLinks.youtube}`,
      color: "text-red-400",
      ocid: "creator-social-youtube"
    },
    creator.socialLinks.tiktok && {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SiTiktok, { className: "w-3.5 h-3.5" }),
      label: `@${creator.socialLinks.tiktok}`,
      href: `https://tiktok.com/@${creator.socialLinks.tiktok}`,
      color: "text-foreground",
      ocid: "creator-social-tiktok"
    },
    creator.socialLinks.website && {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-4 h-4" }),
      label: "Website",
      href: creator.socialLinks.website,
      color: "text-accent",
      ocid: "creator-social-website"
    }
  ].filter(Boolean);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative h-52 sm:h-72 md:h-88 overflow-hidden",
          style: { height: "clamp(200px, 30vw, 360px)" },
          children: [
            creator.coverImage ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: creator.coverImage,
                alt: `${creator.name} banner`,
                className: "w-full h-full object-cover object-center"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full gradient-accent-purple" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 right-4 flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "w-9 h-9 rounded-full glass-dark flex items-center justify-center text-foreground hover:bg-white/20 transition-all duration-200",
                "aria-label": "Share profile",
                "data-ocid": "creator-share-btn",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-4 h-4" })
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 right-4 hidden sm:flex items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 glass-dark rounded-full px-3 py-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 fill-yellow-400 text-yellow-400" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm text-foreground", children: creator.rating.toFixed(1) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs font-body", children: [
                  "(",
                  creator.reviewCount.toLocaleString(),
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 glass-dark rounded-full px-3 py-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5 text-accent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm text-foreground", children: formatFollowers(creator.followerCount) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs font-body", children: "followers" })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 sm:px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-end gap-4",
            style: { marginTop: "-60px" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0 z-10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-28 h-28 sm:w-32 sm:h-32 rounded-full ring-4 ring-card shadow-elevated overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: creator.avatar,
                    alt: creator.name,
                    className: "w-full h-full object-cover",
                    onError: (e) => {
                      e.target.style.display = "none";
                    }
                  }
                ) }),
                creator.verified && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-card flex items-center justify-center shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CircleCheck,
                  {
                    className: "w-7 h-7 text-primary",
                    fill: "currentColor"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    "data-ocid": "creator-follow-btn",
                    onClick: () => setIsFollowing(!isFollowing),
                    className: `h-9 gap-1.5 font-display transition-all duration-200 ${isFollowing ? "border-primary text-primary bg-primary/10 hover:bg-primary/20" : "border-border text-muted-foreground hover:text-foreground hover:border-primary/50"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Bell,
                        {
                          className: `w-3.5 h-3.5 ${isFollowing ? "fill-primary" : ""}`
                        }
                      ),
                      isFollowing ? "Following" : "Follow"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    "data-ocid": "creator-subscribe-btn",
                    className: "h-9 gap-1.5 gradient-accent-purple text-primary-foreground border-0 hover:opacity-90 shadow-glow-primary font-display",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5" }),
                      "Subscribe · from $",
                      startingPrice,
                      "/mo"
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-4 pb-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl sm:text-3xl font-bold text-foreground", children: creator.name }),
            creator.verified && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/15 text-primary border-primary/30 text-xs font-body", children: "Verified Creator" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-base sm:text-lg text-muted-foreground italic", children: [
            '"',
            creator.headline,
            '"'
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 text-sm font-body text-muted-foreground", children: [
            creator.location && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 shrink-0" }),
              creator.location
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/50", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/70", children: creator.handle }),
            creator.joinedDate && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/50", children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Joined ",
                creator.joinedDate
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: creator.categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: cat, size: "sm" }, cat)) }),
          socialLinks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 pt-1", children: socialLinks.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: link.href,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-muted/30 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 group",
              "data-ocid": link.ocid,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `${link.color} group-hover:scale-110 transition-transform`,
                    children: link.icon
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground group-hover:text-foreground transition-colors", children: link.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3 text-muted-foreground/40 group-hover:text-muted-foreground/70 transition-colors" })
              ]
            },
            link.ocid
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2", children: [
            {
              label: "Followers",
              value: formatFollowers(creator.followerCount),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4" }),
              color: "text-accent",
              ocid: "creator-stat-followers"
            },
            {
              label: "Programs",
              value: String(creator.programCount),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4" }),
              color: "text-primary",
              ocid: "creator-stat-programs"
            },
            {
              label: "Students",
              value: formatFollowers(creator.totalStudents),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-4 h-4" }),
              color: "text-secondary",
              ocid: "creator-stat-students"
            },
            {
              label: "Rating",
              value: creator.rating.toFixed(1),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 fill-yellow-400 text-yellow-400" }),
              color: "text-yellow-400",
              ocid: "creator-stat-rating"
            }
          ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border hover:border-primary/30 transition-colors",
              "data-ocid": stat.ocid,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `${stat.color} shrink-0`, children: stat.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-base text-foreground leading-tight", children: stat.value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground font-body text-xs", children: stat.label })
                ] })
              ]
            },
            stat.label
          )) })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 z-30 bg-card/95 backdrop-blur border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex overflow-x-auto scrollbar-thin gap-0",
        style: { scrollbarWidth: "none" },
        children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(tab.id),
            className: `shrink-0 flex items-center gap-1.5 px-5 py-3.5 text-sm font-display font-semibold transition-all duration-200 border-b-2 ${activeTab === tab.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"}`,
            "data-ocid": `creator-tab-${tab.id}`,
            children: [
              tab.label,
              tab.count !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-xs rounded-full px-1.5 py-0.5 font-body ${activeTab === tab.id ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`,
                  children: tab.count.toLocaleString()
                }
              )
            ]
          },
          tab.id
        ))
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 py-8", children: [
      activeTab === "programs" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.3 },
          className: "space-y-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: filters.map((filter) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setProgramFilter(filter),
                className: `px-4 py-1.5 rounded-full text-sm font-body font-medium border transition-all duration-200 ${programFilter === filter ? "bg-primary text-primary-foreground border-primary shadow-glow-primary" : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"}`,
                "data-ocid": `program-filter-${filter.toLowerCase().replace(/ /g, "-")}`,
                children: filter
              },
              filter
            )) }),
            filteredPrograms.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: filteredPrograms.map((program, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.3, delay: idx * 0.06 },
                "data-ocid": `program-card-${program.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProgramCard, { program })
              },
              program.id
            )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "text-center py-16 rounded-2xl border border-dashed border-border bg-muted/20",
                "data-ocid": "creator-programs-empty",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground mb-1", children: "No programs yet" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm font-body", children: [
                    "Check back soon for new content from ",
                    creator.name,
                    "."
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(PricingSection, { creator, tiers: pricingTiers })
          ]
        },
        "programs"
      ),
      activeTab === "classes" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.3 },
          className: "space-y-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground", children: "Upcoming Live Classes" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground font-body text-sm mt-1", children: [
                  "Join ",
                  creator.name.split(" ")[0],
                  " live for interactive training sessions"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent/15 text-accent border-accent/30 font-display", children: [
                MOCK_CLASSES.length,
                " upcoming"
              ] })
            ] }),
            MOCK_CLASSES.map((cls, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: -12 },
                animate: { opacity: 1, x: 0 },
                transition: { duration: 0.3, delay: idx * 0.07 },
                className: "group flex items-start gap-4 p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all duration-200 hover:shadow-card",
                "data-ocid": `class-card-${cls.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex flex-col items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-5 h-5 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-base leading-snug", children: cls.title }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-1.5 flex-wrap", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-sm text-muted-foreground font-body", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5" }),
                            cls.datetime
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-sm text-muted-foreground font-body", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
                            cls.duration,
                            " min"
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-sm text-muted-foreground font-body", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5" }),
                            cls.enrolled,
                            "/",
                            cls.capacity,
                            " spots"
                          ] })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Badge,
                          {
                            className: `text-xs font-body ${cls.type === "Live" ? "bg-red-500/15 text-red-400 border-red-500/30" : "bg-accent/15 text-accent border-accent/30"}`,
                            children: [
                              cls.type === "Live" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-red-400 inline-block mr-1 animate-pulse" }),
                              cls.type
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-xs font-body bg-muted text-muted-foreground border-border", children: cls.level })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "h-full rounded-full transition-all duration-500",
                          style: {
                            width: `${cls.enrolled / cls.capacity * 100}%`,
                            background: cls.enrolled / cls.capacity > 0.8 ? "oklch(var(--secondary))" : "oklch(var(--primary))"
                          }
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-body shrink-0", children: [
                        cls.capacity - cls.enrolled,
                        " spots left"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          size: "sm",
                          className: "h-8 text-xs gradient-accent-purple text-primary-foreground border-0 hover:opacity-90 font-display shrink-0",
                          "data-ocid": `class-join-btn-${cls.id}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-3 h-3 mr-1" }),
                            "Join"
                          ]
                        }
                      )
                    ] })
                  ] })
                ]
              },
              cls.id
            ))
          ]
        },
        "classes"
      ),
      activeTab === "about" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.3 },
          className: "space-y-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-2xl bg-card border border-border p-6 space-y-4",
                "data-ocid": "creator-about-bio",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-xl font-bold text-foreground", children: [
                    "About ",
                    creator.name
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body leading-relaxed text-[15px]", children: creator.bio })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
              {
                label: "Years Teaching",
                value: "10+",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-5 h-5" }),
                color: "text-primary"
              },
              {
                label: "Students Taught",
                value: formatFollowers(creator.totalStudents),
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-5 h-5" }),
                color: "text-accent"
              },
              {
                label: "Programs Created",
                value: String(creator.programCount),
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5" }),
                color: "text-secondary"
              },
              {
                label: "Rating",
                value: `${creator.rating.toFixed(1)}/5`,
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-5 h-5 fill-yellow-400 text-yellow-400" }),
                color: "text-yellow-400"
              }
            ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-2xl bg-card border border-border p-4 text-center",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `${stat.color} flex justify-center mb-2`, children: stat.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-bold text-foreground", children: stat.value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground font-body text-xs mt-0.5", children: stat.label })
                ]
              },
              stat.label
            )) }),
            creator.credentials.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-2xl bg-card border border-border p-6 space-y-4",
                "data-ocid": "creator-credentials",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground", children: "Credentials & Certifications" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: creator.credentials.map((cred) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-primary shrink-0 mt-0.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-body text-sm leading-relaxed", children: cred })
                  ] }, cred)) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-2xl border border-primary/20 bg-primary/5 p-6 space-y-3",
                "data-ocid": "creator-philosophy",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-5 h-5 text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground", children: "Teaching Philosophy" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body leading-relaxed text-[15px]", children: "Every program I create is built on three pillars: science-backed methodology, sustainable progression, and community accountability. I believe fitness isn't about perfection — it's about consistent, intelligent effort over time. My goal is to give you both the tools and the confidence to reach results you never thought possible." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 pt-2", children: ["Science-Based", "Progressive", "Community-First"].map(
                    (pillar) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "text-center p-3 rounded-xl bg-primary/10 border border-primary/20",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-display text-xs font-bold", children: pillar })
                      },
                      pillar
                    )
                  ) })
                ]
              }
            ),
            socialLinks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-2xl bg-card border border-border p-6 space-y-4",
                "data-ocid": "creator-social-links",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-xl font-bold text-foreground", children: [
                    "Follow ",
                    creator.name.split(" ")[0]
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3", children: socialLinks.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: link.href,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border bg-muted/30 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 group",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: `${link.color} group-hover:scale-110 transition-transform`,
                            children: link.icon
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body text-foreground", children: link.label }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3.5 h-3.5 text-muted-foreground/50" })
                      ]
                    },
                    link.ocid
                  )) })
                ]
              }
            )
          ]
        },
        "about"
      ),
      activeTab === "reviews" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.3 },
          className: "space-y-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 rounded-2xl bg-card border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-6xl font-bold text-foreground leading-none", children: avgRating.toFixed(1) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: avgRating, size: "md" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm font-body mt-1", children: [
                  creator.reviewCount.toLocaleString(),
                  " reviews"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 w-full space-y-2.5", children: [5, 4, 3, 2, 1].map((star) => {
                const pct = star === 5 ? 78 : star === 4 ? 15 : star === 3 ? 5 : star === 2 ? 1 : 1;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground w-3 font-body shrink-0", children: star }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-yellow-400 fill-yellow-400 shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      className: "h-full bg-yellow-400 rounded-full",
                      initial: { width: 0 },
                      animate: { width: `${pct}%` },
                      transition: {
                        duration: 0.6,
                        delay: (5 - star) * 0.08
                      }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground w-8 text-right font-body shrink-0", children: [
                    pct,
                    "%"
                  ] })
                ] }, star);
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: reviewsToShow.map((review, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 16 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { duration: 0.3, delay: idx * 0.06 },
                className: "p-5 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors",
                "data-ocid": `review-card-${review.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-10 h-10 shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        AvatarImage,
                        {
                          src: review.userAvatar,
                          alt: review.userName
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-muted text-foreground font-display font-bold text-sm", children: review.userName.slice(0, 2).toUpperCase() })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground text-sm", children: review.userName }),
                          review.verified && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            CircleCheck,
                            {
                              className: "w-3.5 h-3.5 text-primary",
                              fill: "currentColor"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs font-body", children: review.date })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: review.rating, size: "sm" }),
                        review.helpful > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-body", children: [
                          review.helpful,
                          " found helpful"
                        ] })
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground font-body text-sm leading-relaxed", children: [
                    '"',
                    review.text,
                    '"'
                  ] })
                ]
              },
              review.id
            )) })
          ]
        },
        "reviews"
      ),
      relatedCreators.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        RelatedCreatorsSection,
        {
          creators: relatedCreators,
          carouselRef,
          categories: creator.categories
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-0 left-0 right-0 z-40 p-4 bg-card/95 backdrop-blur border-t border-border sm:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        className: "w-full h-12 gradient-accent-purple text-primary-foreground border-0 hover:opacity-90 font-display text-base shadow-glow-primary",
        "data-ocid": "creator-subscribe-mobile-btn",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
          "Subscribe · from $",
          startingPrice,
          "/mo"
        ]
      }
    ) })
  ] });
}
function PricingSection({
  creator,
  tiers
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl sm:text-3xl font-bold text-foreground mb-2", children: "Choose Your Plan" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground font-body", children: [
        "Unlock all of ",
        creator.name.split(" ")[0],
        "'s content with a subscription"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: tiers.map((tier, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.4, delay: idx * 0.1 },
        className: `relative rounded-2xl p-6 flex flex-col gap-4 border transition-all duration-300 hover:shadow-elevated ${tier.isPopular ? "border-primary bg-primary/5 shadow-lg glow-purple" : "border-border bg-card hover:border-primary/40"}`,
        "data-ocid": `pricing-tier-${tier.id}`,
        children: [
          tier.isPopular && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-3.5 left-1/2 -translate-x-1/2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "gradient-accent-purple text-primary-foreground border-0 text-xs font-display px-3 py-1 shadow-lg", children: "Most Popular" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold text-foreground mb-1", children: tier.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs font-body", children: tier.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-3xl font-bold text-foreground", children: [
              "$",
              tier.price
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-sm font-body", children: [
              "/",
              tier.billingPeriod === "month" ? "mo" : "one-time"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5 flex-1", children: tier.features.map((feature) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex items-start gap-2 text-sm font-body text-muted-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary shrink-0 mt-0.5" }),
                feature
              ]
            },
            feature
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: `w-full font-display ${tier.isPopular ? "gradient-accent-purple text-primary-foreground border-0 hover:opacity-90 shadow-glow-primary" : "border-border hover:border-primary/50"}`,
              variant: tier.isPopular ? "default" : "outline",
              "data-ocid": `pricing-cta-${tier.id}`,
              children: [
                tier.isPopular ? "Get Started" : `Subscribe · $${tier.price}/mo`,
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
              ]
            }
          )
        ]
      },
      tier.id
    )) })
  ] });
}
function RelatedCreatorsSection({
  creators,
  carouselRef,
  categories
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.5 },
      className: "mt-12 pt-8 border-t border-border",
      "data-ocid": "related-creators-section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground", children: "Similar Creators" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground font-body text-sm mt-1", children: [
              "More experts in ",
              categories.slice(0, 2).join(" & ")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/explore", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "text-muted-foreground hover:text-foreground font-body gap-1",
              "data-ocid": "related-creators-view-all",
              children: [
                "View all",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: carouselRef, className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: creators.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            whileInView: { opacity: 1, scale: 1 },
            viewport: { once: true },
            transition: { duration: 0.3, delay: idx * 0.08 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/creator/$creatorId", params: { creatorId: c.id }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "group rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/40 hover:shadow-card transition-all duration-200 cursor-pointer",
                "data-ocid": `related-creator-${c.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-20 overflow-hidden", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: c.coverImage,
                        alt: c.name,
                        className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 -mt-6 relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full ring-2 ring-card overflow-hidden mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: c.avatar,
                        alt: c.name,
                        className: "w-full h-full object-cover"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-sm text-foreground truncate", children: c.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground font-body text-xs truncate", children: c.shortBio }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-yellow-400 text-yellow-400" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-bold text-foreground", children: c.rating.toFixed(1) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-body", children: [
                        "· ",
                        formatFollowers(c.followerCount)
                      ] })
                    ] })
                  ] })
                ]
              }
            ) })
          },
          c.id
        )) })
      ]
    }
  );
}
export {
  CreatorProfilePage as default
};
