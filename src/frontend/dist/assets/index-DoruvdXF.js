import { c as createLucideIcon } from "./index-DQmeq7ES.js";
import "./badge-BvbgK7Yf.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode);
const CATEGORY_COLORS = {
  Strength: "bg-primary/20 text-primary border-primary/30",
  HIIT: "bg-secondary/20 text-secondary border-secondary/30",
  Yoga: "bg-accent/20 text-accent border-accent/30",
  Nutrition: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Boxing: "bg-red-500/20 text-red-400 border-red-500/30",
  Running: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Mindfulness: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  Mobility: "bg-teal-500/20 text-teal-400 border-teal-500/30",
  Pilates: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  Cycling: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
};
const DIFFICULTY_COLORS = {
  Beginner: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Intermediate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Advanced: "bg-red-500/20 text-red-400 border-red-500/30",
  "All Levels": "bg-accent/20 text-accent border-accent/30"
};
function formatFollowers(count) {
  if (count >= 1e6) return `${(count / 1e6).toFixed(1)}M`;
  if (count >= 1e3) return `${(count / 1e3).toFixed(1)}K`;
  return count.toString();
}
function formatPrice(price) {
  if (price === 0) return "Free";
  return `$${price}`;
}
export {
  CATEGORY_COLORS as C,
  DIFFICULTY_COLORS as D,
  Calendar as a,
  formatPrice as b,
  formatFollowers as f
};
