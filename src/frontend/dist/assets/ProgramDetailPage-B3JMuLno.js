import { c as createLucideIcon, j as jsxRuntimeExports, X, b as cn, u as useParams, r as reactExports, Z as Zap, L as Link, d as Instagram, Y as Youtube } from "./index-DQmeq7ES.js";
import { G as Globe, C as CategoryBadge, A as Avatar, b as AvatarImage, c as AvatarFallback, a as Shield, S as Share2 } from "./avatar-CXlc2r8t.js";
import { A as Award, S as StarRating } from "./StarRating-BbzWCLTt.js";
import { h as getProgramById, M as MOCK_PROGRAMS, g as getCreatorById, d as getProgramsByCreator, C as Clock, f as Badge, B as BookOpen, c as Button } from "./badge-BvbgK7Yf.js";
import { c as Root, d as Content, e as Close, g as Portal, O as Overlay, C as Check, A as AnimatePresence } from "./index-BxtVOVkp.js";
import { M as Medal, S as Separator } from "./separator-fSLI4F7_.js";
import { a as Calendar, D as DIFFICULTY_COLORS, b as formatPrice, f as formatFollowers } from "./index-DoruvdXF.js";
import { P as Play, a as ArrowRight, A as ArrowLeft } from "./play-CvmvKsKQ.js";
import { U as Users, S as Star } from "./users--m6yNp4H.js";
import { m as motion } from "./proxy-TrVXSYiJ.js";
import { C as CircleCheck } from "./circle-check-RwCzT6sD.js";
import { C as ChevronRight } from "./index-CZHe6FWZ.js";
import { C as ChevronDown } from "./chevron-down-UqjoNiOT.js";
import "./index-BrKDeNFP.js";
import "./index-ygnXnux0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { x: "3", y: "8", width: "18", height: "4", rx: "1", key: "bkv52" }],
  ["path", { d: "M12 8v13", key: "1c76mn" }],
  ["path", { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7", key: "6wjy6b" }],
  [
    "path",
    {
      d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
      key: "1ihvrl"
    }
  ]
];
const Gift = createLucideIcon("gift", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode);
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Close,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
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
  "Peak Performance Session"
];
const MODULE_NAMES = [
  "Foundations",
  "Build Phase",
  "Power Phase",
  "Metabolic",
  "Peak Week",
  "Deload & Recover",
  "Advanced Module",
  "Mastery Phase"
];
const RATING_BARS = [
  { stars: 5, percent: 72 },
  { stars: 4, percent: 18 },
  { stars: 3, percent: 7 },
  { stars: 2, percent: 2 },
  { stars: 1, percent: 1 }
];
const FALLBACK_REVIEWS = [
  {
    id: "r1",
    userName: "Jamie O.",
    userAvatar: "https://randomuser.me/api/portraits/women/1.jpg",
    rating: 5,
    date: "March 2026",
    text: "Honestly the best investment I've made in my fitness. The structure is incredible and I saw real results within the first two weeks.",
    helpful: 142,
    verified: true
  },
  {
    id: "r2",
    userName: "Marcus W.",
    userAvatar: "https://randomuser.me/api/portraits/men/2.jpg",
    rating: 5,
    date: "February 2026",
    text: "I've done a ton of online programs and this is by far the most well-organized. Every session has clear purpose.",
    helpful: 98,
    verified: true
  },
  {
    id: "r3",
    userName: "Priya K.",
    userAvatar: "https://randomuser.me/api/portraits/women/3.jpg",
    rating: 4,
    date: "January 2026",
    text: "Great program with clear instructions. I modified a few exercises for my bad knee and it still worked beautifully.",
    helpful: 64,
    verified: true
  },
  {
    id: "r4",
    userName: "Tyler B.",
    userAvatar: "https://randomuser.me/api/portraits/men/4.jpg",
    rating: 5,
    date: "April 2026",
    text: "Never thought I'd actually finish a 12-week program but here I am. The progression felt manageable every single week.",
    helpful: 77,
    verified: true
  },
  {
    id: "r5",
    userName: "Elena V.",
    userAvatar: "https://randomuser.me/api/portraits/women/5.jpg",
    rating: 5,
    date: "March 2026",
    text: "My confidence in the gym is completely different now. The coaching cues and form breakdown are absolutely top notch.",
    helpful: 55,
    verified: false
  },
  {
    id: "r6",
    userName: "Jordan S.",
    userAvatar: "https://randomuser.me/api/portraits/men/6.jpg",
    rating: 4,
    date: "April 2026",
    text: "The level of coaching here is insane for the price. Would absolutely recommend to anyone serious about results.",
    helpful: 41,
    verified: true
  }
];
function buildCurriculum(weeks) {
  const moduleCount = Math.min(Math.max(weeks, 4), 8);
  return Array.from({ length: moduleCount }, (_, mi) => {
    const modKey = `mod-${mi}`;
    const count = mi === 0 ? 5 : mi % 3 === 0 ? 3 : 4;
    const lessons = Array.from(
      { length: count },
      (_2, li) => ({
        id: `${modKey}-l${li}`,
        title: LESSON_TITLES[(mi * 3 + li) % LESSON_TITLES.length],
        duration: `${10 + li * 4}:${String(li * 9 % 60).padStart(2, "0")}`,
        preview: mi === 0 && li < 2
      })
    );
    return {
      id: modKey,
      title: `Module ${mi + 1}: ${MODULE_NAMES[mi] ?? `Phase ${mi + 1}`}`,
      lessonsCount: count,
      totalHours: `${(count * 0.65).toFixed(1)} hrs`,
      lessons
    };
  });
}
function Breadcrumb({
  creatorName,
  programTitle
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "nav",
    {
      className: "flex items-center gap-1.5 text-xs text-muted-foreground font-body flex-wrap",
      "aria-label": "Breadcrumb",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-foreground transition-colors", children: "Home" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/explore", className: "hover:text-foreground transition-colors", children: "Explore" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate max-w-[120px] hover:text-foreground transition-colors cursor-default", children: creatorName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium truncate max-w-[140px]", children: programTitle })
      ]
    }
  );
}
function RatingBar({ stars, percent }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5 shrink-0 w-20", children: Array.from({ length: 5 }, (_, i) => {
      const starKey = `rb-${stars}-star-${i}`;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Star,
        {
          className: `w-3 h-3 ${i < stars ? "text-yellow-400" : "text-muted-foreground/30"}`,
          fill: i < stars ? "currentColor" : "none"
        },
        starKey
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-full bg-yellow-400 rounded-full transition-all duration-700",
        style: { width: `${percent}%` }
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-body w-8 text-right", children: [
      percent,
      "%"
    ] })
  ] });
}
function ModuleAccordion({
  module,
  isOpen,
  onToggle
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border rounded-xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "w-full flex items-center justify-between p-4 text-left bg-card hover:bg-muted/30 transition-colors duration-200",
        onClick: onToggle,
        "aria-expanded": isOpen,
        "data-ocid": `curriculum-module-${module.id}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm leading-snug", children: module.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: [
                module.lessonsCount,
                " lessons • ",
                module.totalHours
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChevronDown,
            {
              className: `w-5 h-5 text-muted-foreground shrink-0 ml-2 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { height: 0, opacity: 0 },
        animate: { height: "auto", opacity: 1 },
        exit: { height: 0, opacity: 0 },
        transition: { duration: 0.25, ease: "easeInOut" },
        className: "overflow-hidden",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background/50 border-t border-border divide-y divide-border/50", children: module.lessons.map((lesson) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 px-4 py-3 hover:bg-muted/20 transition-colors duration-150",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children: lesson.preview ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3.5 h-3.5 text-accent fill-current ml-0.5" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3 text-muted-foreground" }) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `flex-1 text-sm font-body min-w-0 truncate ${lesson.preview ? "text-foreground" : "text-muted-foreground"}`,
                  children: lesson.title
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                lesson.preview && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[10px] bg-accent/10 text-accent border-accent/20 font-medium px-1.5 py-0.5", children: "Preview" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: lesson.duration })
              ] })
            ]
          },
          lesson.id
        )) })
      },
      `${module.id}-content`
    ) })
  ] });
}
function EnrollmentModal({
  open,
  onClose,
  programTitle,
  price,
  originalPrice,
  coverImage
}) {
  const [success, setSuccess] = reactExports.useState(false);
  function handleConfirm() {
    setSuccess(true);
    setTimeout(() => {
      onClose();
      setSuccess(false);
    }, 2800);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    DialogContent,
    {
      className: "sm:max-w-md bg-card border-border p-0 overflow-hidden",
      "data-ocid": "enroll-modal",
      children: !success ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-40 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: coverImage,
              alt: programTitle,
              className: "w-full h-full object-cover"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 left-5 right-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mb-1", children: "You're enrolling in" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-lg leading-tight line-clamp-2", children: programTitle })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-muted/40 rounded-xl p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Total price" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2 mt-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-display font-bold text-foreground", children: formatPrice(price) }),
                originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground line-through font-body", children: formatPrice(originalPrice) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
              originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-secondary/20 text-secondary border-secondary/30 text-xs font-semibold mb-1", children: [
                Math.round((1 - price / originalPrice) * 100),
                "% OFF"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "One-time payment" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [
            "Full lifetime access",
            "7-day free trial",
            "30-day money-back guarantee",
            "All devices included"
          ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 text-sm font-body text-muted-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary shrink-0" }),
                item
              ]
            },
            item
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "flex-1 font-display font-semibold border-border",
                onClick: onClose,
                "data-ocid": "enroll-modal-cancel",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "flex-1 h-11 font-display font-bold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary shadow-lg shadow-primary/25 transition-all duration-200 hover:scale-[1.02]",
                onClick: handleConfirm,
                "data-ocid": "enroll-modal-confirm",
                children: "Confirm Enrollment"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground font-body", children: "By enrolling you agree to our Terms of Service" })
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.95 },
          animate: { opacity: 1, scale: 1 },
          className: "p-10 flex flex-col items-center gap-4 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { scale: 0 },
                animate: { scale: 1 },
                transition: { delay: 0.15, type: "spring", stiffness: 300 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-primary" })
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground", children: "You're enrolled!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground font-body text-sm mt-1", children: [
                "Welcome to ",
                programTitle,
                ". Your journey starts now."
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "font-display font-semibold bg-gradient-to-r from-primary to-primary/80",
                onClick: () => {
                  onClose();
                  setSuccess(false);
                },
                children: "Go to Dashboard"
              }
            )
          ]
        }
      )
    }
  ) });
}
function EnrollCard({
  price,
  originalPrice,
  coverImage,
  lessonCount,
  onEnroll
}) {
  const monthlyPrice = (price / 4).toFixed(2);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-2xl border border-border bg-card overflow-hidden shadow-xl sticky top-24",
      "data-ocid": "enroll-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-video overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: coverImage,
              alt: "Program preview",
              className: "w-full h-full object-cover",
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card/70 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "absolute inset-0 flex items-center justify-center group",
              "aria-label": "Preview video",
              "data-ocid": "enroll-preview-play",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-200 shadow-lg shadow-primary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-6 h-6 text-primary-foreground fill-current ml-0.5" }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-secondary/90 text-secondary-foreground border-0 text-xs font-display font-bold backdrop-blur-sm", children: "7-Day Free Trial" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-display font-bold text-foreground", children: formatPrice(price) }),
              originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg text-muted-foreground line-through font-body", children: formatPrice(originalPrice) }),
              originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "ml-auto bg-secondary/20 text-secondary border-secondary/30 text-xs font-semibold", children: [
                Math.round((1 - price / originalPrice) * 100),
                "% OFF"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mt-1", children: [
              "or $",
              monthlyPrice,
              "/mo with monthly plan"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "w-full h-12 text-base font-display font-bold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary shadow-lg shadow-primary/25 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]",
                onClick: onEnroll,
                "data-ocid": "enroll-now-btn",
                children: "Enroll Now"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "w-full h-11 font-display font-semibold border-border hover:border-primary/50 hover:text-primary transition-all duration-200",
                "data-ocid": "free-trial-btn",
                children: "Start Free 7-Day Trial"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-3", children: "What's Included" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: [
              "Full lifetime access",
              `${lessonCount} video lessons`,
              "Downloadable resources",
              "Certificate of completion",
              "Community access",
              "Mobile & tablet access"
            ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                className: "flex items-start gap-2.5 text-sm font-body text-foreground/90",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item })
                ]
              },
              item
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 py-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: "30-Day Money-Back Guarantee" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "No questions asked. Full refund." })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "flex-1 gap-2 text-muted-foreground hover:text-foreground font-body",
                "data-ocid": "share-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-4 h-4" }),
                  "Share"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "flex-1 gap-2 text-muted-foreground hover:text-foreground font-body",
                "data-ocid": "gift-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-4 h-4" }),
                  "Gift"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function RelatedProgramCard({
  program
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: "/program/$programId",
      params: { programId: program.id },
      className: "flex-none w-64 group",
      "data-ocid": `related-program-${program.id}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl overflow-hidden border border-border bg-card hover:border-primary/40 transition-all duration-200 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-video overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: program.coverImage,
              alt: program.title,
              className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 left-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: program.category, size: "sm" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-2 right-2 bg-card/90 backdrop-blur-sm rounded-full px-2 py-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-bold text-foreground", children: formatPrice(program.price) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-colors", children: program.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: program.rating, size: "sm" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-body", children: [
              "(",
              program.reviewCount.toLocaleString(),
              ")"
            ] })
          ] })
        ] })
      ] })
    }
  );
}
function ProgramDetailPage() {
  var _a, _b;
  const { programId } = useParams({ strict: false });
  const program = getProgramById(programId) ?? MOCK_PROGRAMS[0];
  const creator = getCreatorById(program.creatorId) ?? {
    ...MOCK_PROGRAMS[0],
    id: "unknown"
  };
  const curriculum = buildCurriculum(program.durationWeeks);
  const totalLessons = curriculum.reduce((acc, m) => acc + m.lessonsCount, 0);
  const totalModules = curriculum.length;
  const relatedPrograms = [
    ...getProgramsByCreator(program.creatorId).filter(
      (p) => p.id !== program.id
    ),
    ...MOCK_PROGRAMS.filter(
      (p) => p.category === program.category && p.id !== program.id && p.creatorId !== program.creatorId
    )
  ].slice(0, 5);
  const [openModules, setOpenModules] = reactExports.useState(
    /* @__PURE__ */ new Set(["mod-0"])
  );
  const [showAllReviews, setShowAllReviews] = reactExports.useState(false);
  const [enrollModalOpen, setEnrollModalOpen] = reactExports.useState(false);
  const carouselRef = reactExports.useRef(null);
  const programReviews = program.reviews && program.reviews.length > 0 ? program.reviews.map((r) => ({
    id: r.id,
    userName: r.userName,
    userAvatar: r.userAvatar,
    rating: r.rating,
    date: r.date,
    text: r.text,
    helpful: r.helpful,
    verified: r.verified
  })) : FALLBACK_REVIEWS;
  const visibleReviews = showAllReviews ? programReviews : programReviews.slice(0, 3);
  function toggleModule(id) {
    setOpenModules((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  function scrollCarousel(dir) {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: dir === "left" ? -280 : 280,
      behavior: "smooth"
    });
  }
  const programDetails = [
    {
      icon: Clock,
      label: "Duration",
      value: `${program.durationWeeks} weeks`,
      color: "text-primary"
    },
    {
      icon: Calendar,
      label: "Sessions/Week",
      value: `${program.sessionsPerWeek}x / week`,
      color: "text-accent"
    },
    {
      icon: Play,
      label: "Per Session",
      value: `${program.sessionDurationMinutes} min`,
      color: "text-secondary"
    },
    {
      icon: Users,
      label: "Students",
      value: program.enrolledCount.toLocaleString(),
      color: "text-yellow-400"
    },
    {
      icon: Award,
      label: "Difficulty",
      value: program.difficulty,
      color: "text-primary"
    },
    { icon: Globe, label: "Language", value: "English", color: "text-accent" },
    {
      icon: Smartphone,
      label: "Access",
      value: "All devices",
      color: "text-secondary"
    },
    {
      icon: Download,
      label: "Resources",
      value: "Downloadable",
      color: "text-muted-foreground"
    },
    {
      icon: Medal,
      label: "Certificate",
      value: "Yes",
      color: "text-yellow-400"
    },
    {
      icon: MessageSquare,
      label: "Support",
      value: "Community",
      color: "text-primary"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      EnrollmentModal,
      {
        open: enrollModalOpen,
        onClose: () => setEnrollModalOpen(false),
        programTitle: program.title,
        price: program.price,
        originalPrice: program.originalPrice,
        coverImage: program.coverImage
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative w-full h-[480px] sm:h-[520px] overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: program.coverImage,
          alt: program.title,
          className: "absolute inset-0 w-full h-full object-cover"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/50" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-secondary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex flex-col justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5", children: creator && "name" in creator ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Breadcrumb,
          {
            creatorName: creator.name,
            programTitle: program.title
          }
        ) : null }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: program.category, size: "sm" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `inline-flex items-center rounded-full border text-xs px-2 py-0.5 font-body font-medium ${DIFFICULTY_COLORS[program.difficulty]}`,
              children: program.difficulty
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 bg-card/80 backdrop-blur-sm rounded-full border border-border/60 px-2.5 py-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-body text-foreground/90", children: [
              program.durationWeeks,
              " weeks"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 bg-card/80 backdrop-blur-sm rounded-full border border-border/60 px-2.5 py-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3 h-3 text-secondary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-body text-foreground/90", children: [
              program.sessionsPerWeek,
              "x / week"
            ] })
          ] }),
          program.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-secondary/20 text-secondary border-secondary/30 text-xs font-semibold backdrop-blur-sm", children: [
            Math.round(
              (1 - program.price / program.originalPrice) * 100
            ),
            "% OFF"
          ] }),
          program.featured && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30 text-xs backdrop-blur-sm", children: "⭐ Featured" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.h1,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5 },
            className: "text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white leading-tight mb-4 max-w-3xl drop-shadow-md",
            children: program.title
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StarRating,
            {
              rating: program.rating,
              size: "sm",
              showValue: true,
              reviewCount: program.reviewCount
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-sm text-white/80 font-body", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-semibold", children: program.enrolledCount.toLocaleString() }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "enrolled" })
          ] }),
          program.price === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/80 text-primary-foreground border-0 text-sm font-display font-bold px-3 py-1", children: "Free" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-display font-bold text-white", children: formatPrice(program.price) }),
            program.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base text-white/50 line-through font-body", children: formatPrice(program.originalPrice) })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden border-b border-border px-4 py-6 bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      EnrollCard,
      {
        price: program.price,
        originalPrice: program.originalPrice,
        coverImage: program.coverImage,
        lessonCount: totalLessons,
        onEnroll: () => setEnrollModalOpen(true)
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 lg:gap-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-12 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base text-muted-foreground font-body leading-relaxed", children: program.description }),
          creator && "name" in creator && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 p-4 rounded-xl bg-muted/30 border border-border/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-12 h-12 ring-2 ring-primary/20 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: creator.avatar, alt: creator.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary font-display font-bold", children: creator.name[0] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm truncate", children: creator.name }),
                creator.verified && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full bg-primary flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-2.5 h-2.5 text-primary-foreground" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body", children: [
                formatFollowers(creator.followerCount),
                " Followers"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/creator/$creatorId",
                params: { creatorId: creator.id },
                className: "text-xs font-display font-semibold text-primary hover:text-primary/80 transition-colors whitespace-nowrap",
                "data-ocid": "creator-profile-link",
                children: "View Profile →"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.section,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            className: "bg-card rounded-2xl border border-border p-6 md:p-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-accent" }) }),
                "What You'll Learn"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: (program.outcomes.length > 0 ? program.outcomes : [
                "Build functional strength with proper technique and form",
                "Master progressive overload to continuously improve",
                "Develop explosive power and athletic performance",
                "Prevent injury with built-in mobility and recovery",
                "Understand training science to program your own workouts",
                "Track and measure progress with evidence-based methods"
              ]).slice(0, 8).map((outcome) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, x: -10 },
                  whileInView: { opacity: 1, x: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.3 },
                  className: "flex items-start gap-3",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3 text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground font-body leading-relaxed", children: outcome })
                  ]
                },
                outcome.slice(0, 30)
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.section,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-display font-bold text-foreground flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5 text-primary" }) }),
                  "Curriculum"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: totalModules }),
                  " ",
                  "Modules,",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: totalLessons }),
                  " ",
                  "Lessons"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: curriculum.map((module) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                ModuleAccordion,
                {
                  module,
                  isOpen: openModules.has(module.id),
                  onToggle: () => toggleModule(module.id)
                },
                module.id
              )) })
            ]
          }
        ),
        creator && "name" in creator && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.section,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            className: "bg-card rounded-2xl border border-border p-6 md:p-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-foreground mb-6", children: "Your Instructor" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 flex flex-col items-center sm:items-start gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-24 h-24 ring-2 ring-primary/20", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: creator.avatar, alt: creator.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary font-display font-bold text-2xl", children: creator.name[0] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center sm:text-left", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-lg leading-tight", children: creator.name }),
                      creator.verified && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 rounded-full bg-primary flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3 text-primary-foreground" }) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: creator.shortBio })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 text-center mt-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-display font-bold text-primary", children: formatFollowers(creator.followerCount) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Followers" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-display font-bold text-accent", children: creator.programCount }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Programs" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-display font-bold text-secondary", children: creator.rating }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Rating" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 justify-center sm:justify-start", children: creator.credentials.slice(0, 3).map((cred) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-xs font-body border-border text-muted-foreground",
                      children: cred
                    },
                    cred
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                    ((_a = creator.socialLinks) == null ? void 0 : _a.instagram) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: `https://instagram.com/${creator.socialLinks.instagram}`,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors",
                        "aria-label": "Instagram",
                        "data-ocid": "instructor-instagram",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "w-4 h-4" })
                      }
                    ),
                    ((_b = creator.socialLinks) == null ? void 0 : _b.youtube) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: `https://youtube.com/@${creator.socialLinks.youtube}`,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors",
                        "aria-label": "YouTube",
                        "data-ocid": "instructor-youtube",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { className: "w-4 h-4" })
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body leading-relaxed mb-4", children: creator.bio }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Link,
                    {
                      to: "/creator/$creatorId",
                      params: { creatorId: creator.id },
                      className: "inline-flex items-center gap-2 text-sm font-display font-semibold text-primary hover:text-primary/80 transition-colors",
                      "data-ocid": "instructor-profile-link",
                      children: [
                        "View Full Profile",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                      ]
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.section,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: "w-5 h-5 text-yellow-400",
                    fill: "currentColor"
                  }
                ) }),
                "Student Reviews"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-6 p-6 bg-card rounded-2xl border border-border mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center shrink-0 gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl font-display font-bold text-foreground", children: program.rating.toFixed(1) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: program.rating, size: "md" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-body mt-1", children: [
                    program.reviewCount.toLocaleString(),
                    " reviews"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { orientation: "vertical", className: "hidden sm:block" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 space-y-2", children: RATING_BARS.map((bar) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  RatingBar,
                  {
                    stars: bar.stars,
                    percent: bar.percent
                  },
                  `rbar-${bar.stars}`
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: visibleReviews.map((review, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.35, delay: i * 0.08 },
                  className: "bg-card rounded-xl border border-border p-5",
                  "data-ocid": `review-card-${review.id}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-9 h-9 shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          AvatarImage,
                          {
                            src: review.userAvatar,
                            alt: review.userName
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary font-display font-bold text-sm", children: review.userName[0] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: review.userName }),
                          review.verified && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[10px] bg-primary/10 text-primary border-primary/20 px-1.5 py-0.5", children: "Verified" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body", children: review.date })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: review.rating, size: "sm" })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body leading-relaxed", children: review.text }),
                    review.helpful > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mt-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: review.helpful }),
                      " ",
                      "people found this helpful"
                    ] })
                  ]
                },
                review.id
              )) }),
              !showAllReviews && programReviews.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  className: "gap-2 font-display font-semibold border-border hover:border-primary/50 hover:text-primary transition-all duration-200",
                  onClick: () => setShowAllReviews(true),
                  "data-ocid": "load-more-reviews-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-4 h-4" }),
                    "See All Reviews"
                  ]
                }
              ) })
            ]
          }
        ),
        relatedPrograms.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.section,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold text-foreground", children: "Related Programs" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => scrollCarousel("left"),
                      className: "w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors",
                      "aria-label": "Scroll left",
                      "data-ocid": "related-carousel-prev",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => scrollCarousel("right"),
                      className: "w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors",
                      "aria-label": "Scroll right",
                      "data-ocid": "related-carousel-next",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  ref: carouselRef,
                  className: "flex gap-4 overflow-x-auto scrollbar-hide pb-2",
                  style: { scrollSnapType: "x mandatory" },
                  children: relatedPrograms.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { scrollSnapAlign: "start" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(RelatedProgramCard, { program: p }) }, p.id))
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          EnrollCard,
          {
            price: program.price,
            originalPrice: program.originalPrice,
            coverImage: program.coverImage,
            lessonCount: totalLessons,
            onEnroll: () => setEnrollModalOpen(true)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-4", children: "Program Details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: programDetails.map(({ icon: Icon, label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground font-body", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-4 h-4 ${color}` }),
                  label
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-semibold text-foreground", children: value })
              ]
            },
            label
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-3", children: "Tags" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: program.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: "text-xs font-body capitalize border-border text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors cursor-pointer",
              children: [
                "#",
                tag
              ]
            },
            `tag-${tag}`
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border border-border rounded-2xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-3", children: "Includes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: program.includes.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex items-center gap-2 text-sm font-body text-muted-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary shrink-0" }),
                item
              ]
            },
            `inc-${item}`
          )) })
        ] })
      ] }) })
    ] }) })
  ] });
}
export {
  ProgramDetailPage as default
};
