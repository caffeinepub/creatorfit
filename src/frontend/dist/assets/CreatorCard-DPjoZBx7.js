import { c as createLucideIcon, j as jsxRuntimeExports, L as Link } from "./index-DQmeq7ES.js";
import { B as BookOpen, c as Button } from "./badge-BvbgK7Yf.js";
import { C as CATEGORY_COLORS, f as formatFollowers } from "./index-DoruvdXF.js";
import { U as Users, S as Star } from "./users--m6yNp4H.js";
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
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const BadgeCheck = createLucideIcon("badge-check", __iconNode);
function CreatorCard({
  creator,
  compact = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/creator/$creatorId",
      params: { creatorId: creator.id },
      className: "group relative bg-card border border-border rounded-xl overflow-hidden cursor-pointer flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_oklch(0.69_0.28_311_/_0.18)] hover:border-primary/40",
      "data-ocid": `creator-card-${creator.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-square overflow-hidden bg-muted", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: creator.avatar,
              alt: creator.name,
              className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-110",
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" }),
          creator.featured && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 ring-2 ring-primary/30 rounded-xl pointer-events-none" }),
          creator.verified && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 bg-primary rounded-full p-1 shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-3.5 h-3.5 text-primary-foreground" }) }),
          creator.featured && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-secondary/90 text-secondary-foreground", children: "Featured" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-3 sm:p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-white text-sm sm:text-base leading-tight truncate", children: creator.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/65 text-xs font-body mt-0.5 truncate", children: creator.handle })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 sm:p-4 flex flex-col gap-2.5 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs sm:text-sm text-foreground/80 font-body leading-snug line-clamp-2", children: creator.headline }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1", children: [
            creator.categories.slice(0, 2).map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-display font-bold border ${CATEGORY_COLORS[cat]}`,
                children: cat
              },
              cat
            )),
            creator.categories.length > 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-body text-muted-foreground bg-muted border border-border", children: [
              "+",
              creator.categories.length - 2
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3 h-3 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body font-medium", children: formatFollowers(creator.followerCount) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body font-medium", children: creator.programCount })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-yellow-400 ml-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 shrink-0", fill: "currentColor" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body font-semibold text-foreground", children: creator.rating })
            ] })
          ] }),
          !compact && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground font-body border-t border-border pt-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-clamp-1 text-foreground/60", children: creator.shortBio }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "w-full font-display font-bold text-xs border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-[0_0_12px_oklch(0.69_0.28_311_/_0.3)] transition-all duration-200",
              "data-ocid": `creator-card-cta-${creator.id}`,
              children: "View Profile"
            }
          ) })
        ] })
      ]
    }
  );
}
export {
  CreatorCard as C
};
