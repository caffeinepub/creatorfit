import { c as createLucideIcon, j as jsxRuntimeExports } from "./index-DQmeq7ES.js";
import { S as Star } from "./users--m6yNp4H.js";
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
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode);
const sizeMap = {
  sm: "w-3.5 h-3.5",
  md: "w-4 h-4",
  lg: "w-5 h-5"
};
const textSizeMap = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base"
};
function StarRating({
  rating,
  maxStars = 5,
  size = "md",
  showValue = false,
  reviewCount
}) {
  const filled = Math.floor(rating);
  const partial = rating - filled;
  const empty = maxStars - filled - (partial > 0 ? 1 : 0);
  const filledStars = Array.from({ length: filled }, (_, i) => `f${i}`);
  const emptyStars = Array.from(
    { length: empty },
    (_, i) => `e${maxStars - empty + i}`
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-1.5",
      "aria-label": `${rating} out of ${maxStars} stars`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
          filledStars.map((key) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              className: `${sizeMap[size]} text-yellow-400 shrink-0`,
              fill: "currentColor"
            },
            key
          )),
          partial > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative inline-block shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `${sizeMap[size]} text-muted-foreground` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "absolute inset-0 overflow-hidden",
                style: { width: `${partial * 100}%` },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: `${sizeMap[size]} text-yellow-400`,
                    fill: "currentColor"
                  }
                )
              }
            )
          ] }),
          emptyStars.map((key) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              className: `${sizeMap[size]} text-muted-foreground/40 shrink-0`
            },
            key
          ))
        ] }),
        showValue && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `font-display font-bold text-foreground ${textSizeMap[size]}`,
            children: rating.toFixed(1)
          }
        ),
        reviewCount !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `text-muted-foreground font-body ${textSizeMap[size]}`,
            children: [
              "(",
              reviewCount.toLocaleString(),
              ")"
            ]
          }
        )
      ]
    }
  );
}
export {
  Award as A,
  StarRating as S
};
