import { j as jsxRuntimeExports, L as Link } from "./index-DQmeq7ES.js";
import { f as Badge, C as Clock } from "./badge-BvbgK7Yf.js";
import { b as formatPrice, C as CATEGORY_COLORS, D as DIFFICULTY_COLORS, a as Calendar } from "./index-DoruvdXF.js";
import { U as Users, S as Star } from "./users--m6yNp4H.js";
function ProgramCard({
  program,
  compact = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/program/$programId",
      params: { programId: program.id },
      className: "group block bg-card border border-border rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_oklch(0.78_0.26_210_/_0.15)] hover:border-accent/40",
      "data-ocid": `program-card-${program.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-video overflow-hidden bg-muted", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: program.coverImage,
              alt: program.title,
              className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2.5 right-2.5 flex items-center gap-1.5", children: [
            program.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-white/55 line-through font-body hidden sm:inline", children: formatPrice(program.originalPrice) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-primary text-primary-foreground text-xs sm:text-sm font-display font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg shadow-lg", children: formatPrice(program.price) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-2.5 left-2.5 flex items-center gap-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-display font-bold border ${CATEGORY_COLORS[program.category]}`,
              children: program.category
            }
          ) }),
          program.featured && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2.5 left-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-secondary/90 text-secondary-foreground", children: "Featured" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 sm:p-4 flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-accent transition-colors duration-200", children: program.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: program.creatorAvatar,
                alt: program.creatorName,
                className: "w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover shrink-0 ring-1 ring-border"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body truncate flex-1 min-w-0", children: program.creatorName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: `shrink-0 text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 font-display font-bold ${DIFFICULTY_COLORS[program.difficulty]}`,
                children: program.difficulty
              }
            )
          ] }),
          !compact && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 text-[10px] sm:text-xs text-muted-foreground font-body", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3 shrink-0" }),
                program.durationWeeks,
                "w"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 shrink-0" }),
                program.sessionDurationMinutes,
                "m"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 ml-auto", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3 h-3 shrink-0" }),
                program.enrolledCount >= 1e3 ? `${(program.enrolledCount / 1e3).toFixed(1)}K` : program.enrolledCount
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 pt-1.5 border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Star,
                {
                  className: `w-3 h-3 ${star <= Math.round(program.rating) ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground/30"}`
                },
                star
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-bold text-foreground", children: program.rating }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground font-body", children: [
                "(",
                program.reviewCount.toLocaleString(),
                ")"
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  ProgramCard as P
};
