import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, f as React, h as clsx, b as cn } from "./index-DQmeq7ES.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
];
const BookOpen = createLucideIcon("book-open", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup == "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup == "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
var REACT_LAZY_TYPE = Symbol.for("react.lazy");
var use = React[" use ".trim().toString()];
function isPromiseLike(value) {
  return typeof value === "object" && value !== null && "then" in value;
}
function isLazyComponent(element) {
  return element != null && typeof element === "object" && "$$typeof" in element && element.$$typeof === REACT_LAZY_TYPE && "_payload" in element && isPromiseLike(element._payload);
}
// @__NO_SIDE_EFFECTS__
function createSlot(ownerName) {
  const SlotClone = /* @__PURE__ */ createSlotClone(ownerName);
  const Slot2 = reactExports.forwardRef((props, forwardedRef) => {
    let { children, ...slotProps } = props;
    if (isLazyComponent(children) && typeof use === "function") {
      children = use(children._payload);
    }
    const childrenArray = reactExports.Children.toArray(children);
    const slottable = childrenArray.find(isSlottable);
    if (slottable) {
      const newElement = slottable.props.children;
      const newChildren = childrenArray.map((child) => {
        if (child === slottable) {
          if (reactExports.Children.count(newElement) > 1) return reactExports.Children.only(null);
          return reactExports.isValidElement(newElement) ? newElement.props.children : null;
        } else {
          return child;
        }
      });
      return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children: reactExports.isValidElement(newElement) ? reactExports.cloneElement(newElement, void 0, newChildren) : null });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children });
  });
  Slot2.displayName = `${ownerName}.Slot`;
  return Slot2;
}
var Slot = /* @__PURE__ */ createSlot("Slot");
// @__NO_SIDE_EFFECTS__
function createSlotClone(ownerName) {
  const SlotClone = reactExports.forwardRef((props, forwardedRef) => {
    let { children, ...slotProps } = props;
    if (isLazyComponent(children) && typeof use === "function") {
      children = use(children._payload);
    }
    if (reactExports.isValidElement(children)) {
      const childrenRef = getElementRef(children);
      const props2 = mergeProps(slotProps, children.props);
      if (children.type !== reactExports.Fragment) {
        props2.ref = forwardedRef ? composeRefs(forwardedRef, childrenRef) : childrenRef;
      }
      return reactExports.cloneElement(children, props2);
    }
    return reactExports.Children.count(children) > 1 ? reactExports.Children.only(null) : null;
  });
  SlotClone.displayName = `${ownerName}.SlotClone`;
  return SlotClone;
}
var SLOTTABLE_IDENTIFIER = Symbol("radix.slottable");
function isSlottable(child) {
  return reactExports.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
}
function mergeProps(slotProps, childProps) {
  const overrideProps = { ...childProps };
  for (const propName in childProps) {
    const slotPropValue = slotProps[propName];
    const childPropValue = childProps[propName];
    const isHandler = /^on[A-Z]/.test(propName);
    if (isHandler) {
      if (slotPropValue && childPropValue) {
        overrideProps[propName] = (...args) => {
          const result = childPropValue(...args);
          slotPropValue(...args);
          return result;
        };
      } else if (slotPropValue) {
        overrideProps[propName] = slotPropValue;
      }
    } else if (propName === "style") {
      overrideProps[propName] = { ...slotPropValue, ...childPropValue };
    } else if (propName === "className") {
      overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
    }
  }
  return { ...slotProps, ...overrideProps };
}
function getElementRef(element) {
  var _a, _b;
  let getter = (_a = Object.getOwnPropertyDescriptor(element.props, "ref")) == null ? void 0 : _a.get;
  let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.ref;
  }
  getter = (_b = Object.getOwnPropertyDescriptor(element, "ref")) == null ? void 0 : _b.get;
  mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.props.ref;
  }
  return element.props.ref || element.ref;
}
const falsyToString = (value) => typeof value === "boolean" ? `${value}` : value === 0 ? "0" : value;
const cx = clsx;
const cva = (base, config) => (props) => {
  var _config_compoundVariants;
  if ((config === null || config === void 0 ? void 0 : config.variants) == null) return cx(base, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
  const { variants, defaultVariants } = config;
  const getVariantClassNames = Object.keys(variants).map((variant) => {
    const variantProp = props === null || props === void 0 ? void 0 : props[variant];
    const defaultVariantProp = defaultVariants === null || defaultVariants === void 0 ? void 0 : defaultVariants[variant];
    if (variantProp === null) return null;
    const variantKey = falsyToString(variantProp) || falsyToString(defaultVariantProp);
    return variants[variant][variantKey];
  });
  const propsWithoutUndefined = props && Object.entries(props).reduce((acc, param) => {
    let [key, value] = param;
    if (value === void 0) {
      return acc;
    }
    acc[key] = value;
    return acc;
  }, {});
  const getCompoundVariantClassNames = config === null || config === void 0 ? void 0 : (_config_compoundVariants = config.compoundVariants) === null || _config_compoundVariants === void 0 ? void 0 : _config_compoundVariants.reduce((acc, param) => {
    let { class: cvClass, className: cvClassName, ...compoundVariantOptions } = param;
    return Object.entries(compoundVariantOptions).every((param2) => {
      let [key, value] = param2;
      return Array.isArray(value) ? value.includes({
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key]) : {
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key] === value;
    }) ? [
      ...acc,
      cvClass,
      cvClassName
    ] : acc;
  }, []);
  return cx(base, getVariantClassNames, getCompoundVariantClassNames, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
};
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "button";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "button",
      className: cn(buttonVariants({ variant, size, className })),
      ...props
    }
  );
}
const MOCK_REVIEWS = [
  {
    id: "rev-1",
    userId: "u1",
    userName: "Jamie O.",
    userAvatar: "https://randomuser.me/api/portraits/women/1.jpg",
    programId: "prog-1",
    creatorId: "creator-1",
    rating: 5,
    text: "Added 40lbs to my deadlift in 12 weeks. Genuinely transformative.",
    date: "March 2026",
    helpful: 142,
    verified: true
  },
  {
    id: "rev-2",
    userId: "u2",
    userName: "Herdknot F.",
    userAvatar: "https://randomuser.me/api/portraits/men/2.jpg",
    programId: "prog-2",
    creatorId: "creator-2",
    rating: 5,
    text: "The community here is unbelievable. Maya responds to questions and I haven't missed a day in 6 weeks.",
    date: "February 2026",
    helpful: 98,
    verified: true
  },
  {
    id: "rev-3",
    userId: "u3",
    userName: "Rory M.",
    userAvatar: "https://randomuser.me/api/portraits/men/3.jpg",
    programId: "prog-6",
    creatorId: "creator-6",
    rating: 5,
    text: "Ran my first 5K last weekend. 6 months ago I couldn't run a block. Incredible.",
    date: "April 2026",
    helpful: 201,
    verified: true
  },
  {
    id: "rev-4",
    userId: "u4",
    userName: "Alexa P.",
    userAvatar: "https://randomuser.me/api/portraits/women/4.jpg",
    programId: "prog-3",
    creatorId: "creator-3",
    rating: 5,
    text: "Finally a program that doesn't treat women like they need to 'tone'. I'm stronger and more confident than ever.",
    date: "March 2026",
    helpful: 178,
    verified: true
  },
  {
    id: "rev-5",
    userId: "u5",
    userName: "Daniel K.",
    userAvatar: "https://randomuser.me/api/portraits/men/5.jpg",
    programId: "prog-8",
    creatorId: "creator-8",
    rating: 5,
    text: "Chris's periodization is next level. I felt the progressive overload every single week. PRed my squat by 25kg.",
    date: "April 2026",
    helpful: 134,
    verified: true
  },
  {
    id: "rev-6",
    userId: "u6",
    userName: "Sasha R.",
    userAvatar: "https://randomuser.me/api/portraits/women/6.jpg",
    programId: "prog-7",
    creatorId: "creator-7",
    rating: 5,
    text: "The 30-day reset genuinely changed my sleep. I wake up energized for the first time in years.",
    date: "March 2026",
    helpful: 89,
    verified: true
  },
  {
    id: "rev-7",
    userId: "u7",
    userName: "Marcus B.",
    userAvatar: "https://randomuser.me/api/portraits/men/7.jpg",
    programId: "prog-4",
    creatorId: "creator-4",
    rating: 5,
    text: "Devon is the real deal. The boxing combinations carry over to real boxing — I learned actual technique.",
    date: "February 2026",
    helpful: 112,
    verified: true
  },
  {
    id: "rev-8",
    userId: "u8",
    userName: "Priya S.",
    userAvatar: "https://randomuser.me/api/portraits/women/8.jpg",
    programId: "prog-5",
    creatorId: "creator-5",
    rating: 5,
    text: "Changed my relationship with food completely. No more guilt, just performance-based eating.",
    date: "January 2026",
    helpful: 67,
    verified: true
  },
  {
    id: "rev-9",
    userId: "u9",
    userName: "Tom W.",
    userAvatar: "https://randomuser.me/api/portraits/men/9.jpg",
    programId: "prog-11",
    creatorId: "creator-6",
    rating: 5,
    text: "Ran my first marathon in 4:12. James's plan handled the mileage buildup perfectly.",
    date: "April 2026",
    helpful: 156,
    verified: true
  },
  {
    id: "rev-10",
    userId: "u10",
    userName: "Elena V.",
    userAvatar: "https://randomuser.me/api/portraits/women/10.jpg",
    programId: "prog-9",
    creatorId: "creator-1",
    rating: 4,
    text: "Great HIIT program. Lost 8lbs in the month without any equipment. Format is really efficient.",
    date: "March 2026",
    helpful: 44,
    verified: true
  },
  {
    id: "rev-11",
    userId: "u11",
    userName: "Chris A.",
    userAvatar: "https://randomuser.me/api/portraits/men/11.jpg",
    programId: "prog-10",
    creatorId: "creator-7",
    rating: 5,
    text: "My back pain is completely gone after 4 weeks. The core work in this program is exceptional.",
    date: "February 2026",
    helpful: 91,
    verified: true
  },
  {
    id: "rev-12",
    userId: "u12",
    userName: "Nina L.",
    userAvatar: "https://randomuser.me/api/portraits/women/12.jpg",
    programId: "prog-12",
    creatorId: "creator-4",
    rating: 4,
    text: "Love the boxing fundamentals. Devon breaks down every combination so clearly.",
    date: "March 2026",
    helpful: 38,
    verified: true
  },
  {
    id: "rev-13",
    userId: "u13",
    userName: "Jordan S.",
    userAvatar: "https://randomuser.me/api/portraits/men/13.jpg",
    programId: "prog-1",
    creatorId: "creator-1",
    rating: 5,
    text: "Marcus checks in on form videos. The level of coaching here is insane for the price.",
    date: "April 2026",
    helpful: 77,
    verified: true
  },
  {
    id: "rev-14",
    userId: "u14",
    userName: "Alicia H.",
    userAvatar: "https://randomuser.me/api/portraits/women/14.jpg",
    programId: "prog-2",
    creatorId: "creator-2",
    rating: 5,
    text: "I didn't think yoga and HIIT could coexist this well. My flexibility AND cardio improved simultaneously.",
    date: "January 2026",
    helpful: 103,
    verified: true
  },
  {
    id: "rev-15",
    userId: "u15",
    userName: "Ben T.",
    userAvatar: "https://randomuser.me/api/portraits/men/15.jpg",
    programId: "prog-3",
    creatorId: "creator-3",
    rating: 5,
    text: "My wife crushed this program and now she's deadlifting 2x bodyweight. Cardia's coaching style is everything.",
    date: "March 2026",
    helpful: 55,
    verified: true
  },
  {
    id: "rev-16",
    userId: "u16",
    userName: "Fatima O.",
    userAvatar: "https://randomuser.me/api/portraits/women/16.jpg",
    programId: "prog-5",
    creatorId: "creator-5",
    rating: 5,
    text: "Priya's science-based approach to nutrition is refreshing. No dogma, just evidence.",
    date: "February 2026",
    helpful: 61,
    verified: true
  },
  {
    id: "rev-17",
    userId: "u17",
    userName: "Tyler M.",
    userAvatar: "https://randomuser.me/api/portraits/men/17.jpg",
    programId: "prog-8",
    creatorId: "creator-8",
    rating: 5,
    text: "16 weeks felt short. The athlete assessment at the start identified my exact weaknesses and the program crushed them.",
    date: "April 2026",
    helpful: 88,
    verified: true
  },
  {
    id: "rev-18",
    userId: "u18",
    userName: "Isabelle C.",
    userAvatar: "https://randomuser.me/api/portraits/women/18.jpg",
    programId: "prog-7",
    creatorId: "creator-7",
    rating: 4,
    text: "The meditation guides are exceptional. Sofia's voice is incredibly calming.",
    date: "March 2026",
    helpful: 42,
    verified: true
  },
  {
    id: "rev-19",
    userId: "u19",
    userName: "Andre G.",
    userAvatar: "https://randomuser.me/api/portraits/men/19.jpg",
    programId: "prog-4",
    creatorId: "creator-4",
    rating: 5,
    text: "I've done CrossFit, OrangeTheory, everything. This is hands down the best conditioning program I've done.",
    date: "January 2026",
    helpful: 119,
    verified: true
  },
  {
    id: "rev-20",
    userId: "u20",
    userName: "Mei Z.",
    userAvatar: "https://randomuser.me/api/portraits/women/20.jpg",
    programId: "prog-6",
    creatorId: "creator-6",
    rating: 5,
    text: "I'm 52 and just finished my first 5K. James's progression was perfectly calibrated.",
    date: "April 2026",
    helpful: 234,
    verified: true
  },
  {
    id: "rev-21",
    userId: "u21",
    userName: "Owen R.",
    userAvatar: "https://randomuser.me/api/portraits/men/21.jpg",
    programId: "prog-13",
    creatorId: "creator-9",
    rating: 5,
    text: "Best cycling program I've found online. Power-based training made sense from day one.",
    date: "March 2026",
    helpful: 72,
    verified: true
  },
  {
    id: "rev-22",
    userId: "u22",
    userName: "Grace T.",
    userAvatar: "https://randomuser.me/api/portraits/women/22.jpg",
    programId: "prog-14",
    creatorId: "creator-10",
    rating: 5,
    text: "Finally understand how to periodize my nutrition around training cycles. Game-changing.",
    date: "February 2026",
    helpful: 49,
    verified: true
  },
  {
    id: "rev-23",
    userId: "u23",
    userName: "Leo N.",
    userAvatar: "https://randomuser.me/api/portraits/men/23.jpg",
    programId: "prog-15",
    creatorId: "creator-11",
    rating: 4,
    text: "Great mobility program. My hips are finally opening up after years of desk work.",
    date: "March 2026",
    helpful: 63,
    verified: true
  },
  {
    id: "rev-24",
    userId: "u24",
    userName: "Camille B.",
    userAvatar: "https://randomuser.me/api/portraits/women/24.jpg",
    programId: "prog-16",
    creatorId: "creator-12",
    rating: 5,
    text: "Dropped 15lbs and kept it off. The sustainable approach here actually works long term.",
    date: "April 2026",
    helpful: 145,
    verified: true
  },
  {
    id: "rev-25",
    userId: "u25",
    userName: "Finn A.",
    userAvatar: "https://randomuser.me/api/portraits/men/25.jpg",
    programId: "prog-17",
    creatorId: "creator-13",
    rating: 5,
    text: "The recovery protocols in this program are something I've never seen anywhere else. My sleep improved dramatically.",
    date: "March 2026",
    helpful: 81,
    verified: true
  }
];
const MOCK_CREATORS = [
  {
    id: "creator-1",
    name: "Marcus Thompson",
    slug: "marcus-thompson",
    handle: "@marcuslifts",
    headline: "Build elite strength. Train with purpose.",
    bio: "NSCA-certified strength coach with 12 years experience helping athletes and everyday people build functional strength. Former D1 collegiate linebacker turned performance coach. My programs blend power, mobility, and mindset to create athletes for life.",
    shortBio: "NSCA-certified strength coach • 12 years experience",
    avatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=600&fit=crop",
    categories: ["Strength", "HIIT"],
    credentials: ["NSCA-CSCS", "NASM-CPT", "FMS Level 2", "Former D1 Athlete"],
    followerCount: 84200,
    programCount: 7,
    rating: 4.9,
    reviewCount: 2841,
    verified: true,
    featured: true,
    topProgram: "Power Builder 12-Week System",
    location: "Los Angeles, CA",
    joinedDate: "January 2022",
    totalStudents: 52400,
    socialLinks: { instagram: "marcuslifts", youtube: "MarcusThompsonFit" },
    pricingTiers: [
      {
        id: "pt-1-1",
        name: "Basic",
        price: 49,
        billingPeriod: "month",
        description: "Access to all strength programs",
        features: [
          "All program videos",
          "Exercise library",
          "Progress tracking"
        ],
        isPopular: false
      },
      {
        id: "pt-1-2",
        name: "Pro",
        price: 99,
        billingPeriod: "month",
        description: "Full coaching + community",
        features: [
          "Everything in Basic",
          "Monthly Q&A calls",
          "Form check videos",
          "Community Discord"
        ],
        isPopular: true
      }
    ]
  },
  {
    id: "creator-2",
    name: "Maya Lin",
    slug: "maya-lin",
    handle: "@mayamovement",
    headline: "Flow harder. Breathe deeper. Move better.",
    bio: "200-hour RYT yoga instructor and HIIT specialist. I bridge the gap between intense training and mindful recovery. Whether you want to crush your first 5K or finally nail that headstand, my approach helps you build body and mind together.",
    shortBio: "Yoga RYT-200 • HIIT Specialist",
    avatar: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=1200&h=600&fit=crop",
    categories: ["Yoga", "HIIT", "Mindfulness"],
    credentials: ["RYT-200", "ACE-CPT", "Breathwork Facilitator"],
    followerCount: 127400,
    programCount: 11,
    rating: 4.8,
    reviewCount: 5203,
    verified: true,
    featured: true,
    topProgram: "Flow & Fire 8-Week Program",
    location: "Austin, TX",
    joinedDate: "March 2021",
    totalStudents: 78900,
    socialLinks: { instagram: "mayamovement", tiktok: "mayamovement" },
    pricingTiers: [
      {
        id: "pt-2-1",
        name: "Flow",
        price: 39,
        billingPeriod: "month",
        description: "All yoga & meditation content",
        features: [
          "All yoga programs",
          "Meditation library",
          "Weekly live class"
        ],
        isPopular: false
      },
      {
        id: "pt-2-2",
        name: "Fire",
        price: 79,
        billingPeriod: "month",
        description: "Yoga + HIIT + coaching",
        features: [
          "Everything in Flow",
          "HIIT programs",
          "Monthly 1:1 consult",
          "Priority community access"
        ],
        isPopular: true
      }
    ]
  },
  {
    id: "creator-3",
    name: "Cardia Sarson",
    slug: "cardia-sarson",
    handle: "@cardiafit",
    headline: "Real strength. Zero compromise.",
    bio: "Strength & conditioning specialist with a focus on women's performance. Former Olympic trial athlete. I help women build confidence, resilience, and real-world strength. No pink dumbbells, no fluff — just results-driven training for serious women.",
    shortBio: "Strength & Conditioning • Women's Performance",
    avatar: "https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=1200&h=600&fit=crop",
    categories: ["Strength", "HIIT"],
    credentials: [
      "CSCS",
      "Former Olympic Trialist",
      "ISSA Specialist",
      "PN Level 1 Nutrition"
    ],
    followerCount: 62800,
    programCount: 5,
    rating: 4.9,
    reviewCount: 1920,
    verified: true,
    featured: true,
    topProgram: "Strong AF: Women's Power Program",
    location: "New York, NY",
    joinedDate: "June 2022",
    totalStudents: 31200,
    socialLinks: { instagram: "cardiafit", youtube: "CardiaFit" },
    pricingTiers: [
      {
        id: "pt-3-1",
        name: "Strong",
        price: 59,
        billingPeriod: "month",
        description: "Women's strength programs",
        features: ["All programs", "Nutrition guide", "Community forum"],
        isPopular: false
      },
      {
        id: "pt-3-2",
        name: "Elite",
        price: 119,
        billingPeriod: "month",
        description: "Full performance coaching",
        features: [
          "Everything in Strong",
          "Bi-weekly check-ins",
          "Custom programming",
          "Discord VIP access"
        ],
        isPopular: true
      }
    ]
  },
  {
    id: "creator-4",
    name: "Devon Okafor",
    slug: "devon-okafor",
    handle: "@devonboxes",
    headline: "Train like a fighter. Perform like a champion.",
    bio: "Professional boxer turned fitness coach. 10+ years in the ring, now channeling that energy into community fitness. My boxing-inspired HIIT programs will have you moving better, hitting harder (the bag!), and transforming your body in ways the gym never could.",
    shortBio: "Pro Boxer • HIIT & Boxing Fitness Coach",
    avatar: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=1200&h=600&fit=crop",
    categories: ["Boxing", "HIIT"],
    credentials: [
      "Pro Boxing Record 18-2",
      "NASM-CPT",
      "USA Boxing Coach",
      "HIIT Specialist"
    ],
    followerCount: 98300,
    programCount: 6,
    rating: 4.7,
    reviewCount: 3412,
    verified: true,
    featured: false,
    topProgram: "Knockout Conditioning: 6-Week Shred",
    location: "Miami, FL",
    joinedDate: "August 2021",
    totalStudents: 47600,
    socialLinks: { instagram: "devonboxes", tiktok: "devonboxes" }
  },
  {
    id: "creator-5",
    name: "Priya Nair",
    slug: "priya-nair",
    handle: "@priyanutrition",
    headline: "Fuel your performance. Own your results.",
    bio: "Registered Dietitian and certified nutrition coach. I help athletes and fitness enthusiasts fuel their performance with sustainable, science-backed strategies. Forget fad diets — learn to eat for performance, recovery, and longevity.",
    shortBio: "Registered Dietitian • Sports Nutrition",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&h=600&fit=crop",
    categories: ["Nutrition", "Mindfulness"],
    credentials: ["RD", "CSSD", "PN Level 2", "ACE Health Coach"],
    followerCount: 43600,
    programCount: 4,
    rating: 4.8,
    reviewCount: 1156,
    verified: true,
    featured: false,
    topProgram: "Fuel Like An Athlete: 90-Day Plan",
    location: "San Francisco, CA",
    joinedDate: "April 2022",
    totalStudents: 18900,
    socialLinks: { instagram: "priyanutrition", youtube: "PriyaNairNutrition" }
  },
  {
    id: "creator-6",
    name: "James Whitfield",
    slug: "james-whitfield",
    handle: "@jamesruns",
    headline: "Your first finish line is closer than you think.",
    bio: "Sub-3 hour marathoner and USATF-certified running coach. I've helped over 2,000 runners cross their first finish line, PR their races, and fall in love with the sport. My plans adapt to YOUR life — not the other way around.",
    shortBio: "USATF Coach • Sub-3hr Marathoner",
    avatar: "https://images.unsplash.com/photo-1530137073521-2f0c1d1e2d29?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1483721310020-03333e577078?w=1200&h=600&fit=crop",
    categories: ["Running", "HIIT"],
    credentials: [
      "USATF Level 2",
      "RRCA Certified",
      "Sub-3hr Marathoner",
      "15x Race Finisher"
    ],
    followerCount: 56100,
    programCount: 8,
    rating: 4.9,
    reviewCount: 2187,
    verified: true,
    featured: false,
    topProgram: "Zero to 5K: 8-Week Beginner Plan",
    location: "Chicago, IL",
    joinedDate: "February 2021",
    totalStudents: 39800,
    socialLinks: { instagram: "jamesruns", youtube: "JamesWhitfieldRuns" }
  },
  {
    id: "creator-7",
    name: "Sofia Reyes",
    slug: "sofia-reyes",
    handle: "@sofiaflows",
    headline: "Find stillness. Build resilience. Live fully.",
    bio: "E-RYT 500 yoga teacher and mindfulness meditation guide. After burning out in corporate finance, I discovered the power of integrative wellness. Now I teach yoga nidra, breathwork, and mindful movement to help professionals find presence, peace, and physical vitality.",
    shortBio: "E-RYT 500 • Meditation & Mindfulness",
    avatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&h=600&fit=crop",
    categories: ["Yoga", "Mindfulness", "Mobility"],
    credentials: [
      "E-RYT 500",
      "YACEP",
      "Mindfulness-Based Stress Reduction",
      "Yoga Nidra Certified"
    ],
    followerCount: 71900,
    programCount: 9,
    rating: 4.8,
    reviewCount: 3044,
    verified: true,
    featured: false,
    topProgram: "30-Day Mind-Body Reset",
    location: "Denver, CO",
    joinedDate: "September 2021",
    totalStudents: 44200,
    socialLinks: { instagram: "sofiaflows", tiktok: "sofiaflows" }
  },
  {
    id: "creator-8",
    name: "Chris Johnson",
    slug: "chris-johnson",
    handle: "@chrisjfit",
    headline: "Elite performance. For everyone.",
    bio: "ACE-certified personal trainer and former NFL conditioning coach. 15 years of working with elite and everyday athletes. I specialize in explosive performance training, injury prevention, and helping desk workers reclaim their athletic potential.",
    shortBio: "ACE-CPT • Former NFL Conditioning Coach",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=1200&h=600&fit=crop",
    categories: ["Strength", "HIIT", "Mobility"],
    credentials: ["ACE-CPT", "CSCS", "Former NFL Coach", "FMS Level 3"],
    followerCount: 115600,
    programCount: 12,
    rating: 4.9,
    reviewCount: 4821,
    verified: true,
    featured: true,
    topProgram: "Athlete Foundation: 16-Week Elite System",
    location: "Dallas, TX",
    joinedDate: "November 2020",
    totalStudents: 86300,
    socialLinks: { instagram: "chrisjfit", youtube: "ChrisJFitness" },
    pricingTiers: [
      {
        id: "pt-8-1",
        name: "Foundation",
        price: 69,
        billingPeriod: "month",
        description: "All programs + community",
        features: [
          "All video programs",
          "Athlete assessment",
          "Community forum",
          "Exercise library"
        ],
        isPopular: false
      },
      {
        id: "pt-8-2",
        name: "Elite",
        price: 149,
        billingPeriod: "month",
        description: "Full elite coaching experience",
        features: [
          "Everything in Foundation",
          "Monthly 1:1 call",
          "Custom periodization",
          "Priority email support",
          "VIP Discord"
        ],
        isPopular: true
      }
    ]
  },
  {
    id: "creator-9",
    name: "Tyler Brooks",
    slug: "tyler-brooks",
    handle: "@tylercycles",
    headline: "Ride stronger. Race faster.",
    bio: "Professional cycling coach and former UCI Continental rider. I specialize in power-based training for cyclists of all levels — from first-time riders to competitive racers. My data-driven approach delivers measurable FTP gains and race-day performance.",
    shortBio: "UCI Coach • Power-Based Cycling Training",
    avatar: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop",
    categories: ["Cycling", "HIIT"],
    credentials: [
      "USA Cycling Level 2",
      "Former UCI Pro Rider",
      "TrainingPeaks Certified",
      "VO2max Specialist"
    ],
    followerCount: 34800,
    programCount: 6,
    rating: 4.8,
    reviewCount: 892,
    verified: true,
    featured: false,
    topProgram: "FTP Builder: 12-Week Power Plan",
    location: "Boulder, CO",
    joinedDate: "May 2022",
    totalStudents: 14200,
    socialLinks: { instagram: "tylercycles", youtube: "TylerBrooksCycling" }
  },
  {
    id: "creator-10",
    name: "Aaliya Hassan",
    slug: "aaliya-hassan",
    handle: "@aaliyahealth",
    headline: "Nourish your body. Optimize your life.",
    bio: "Sports dietitian and certified diabetes educator. I combine functional nutrition with performance science to help people lose fat, gain energy, and fix their relationship with food. My evidence-based approach has helped thousands transform their health without restriction.",
    shortBio: "Sports RD • Functional Nutrition Expert",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200&h=600&fit=crop",
    categories: ["Nutrition"],
    credentials: [
      "RD",
      "CSSD",
      "CDE",
      "PN Level 2",
      "Functional Medicine Practitioner"
    ],
    followerCount: 52300,
    programCount: 5,
    rating: 4.9,
    reviewCount: 1423,
    verified: true,
    featured: false,
    topProgram: "Metabolic Reset: 90-Day Nutrition System",
    location: "Toronto, ON",
    joinedDate: "January 2022",
    totalStudents: 21800,
    socialLinks: { instagram: "aaliyahealth", tiktok: "aaliyahealth" }
  },
  {
    id: "creator-11",
    name: "Rafael Mendez",
    slug: "rafael-mendez",
    handle: "@rafamoves",
    headline: "Move without limits.",
    bio: "Physical therapist and mobility specialist. After rebuilding from a career-ending injury, I dedicated my life to understanding human movement. My programs eliminate pain, restore range of motion, and build the movement foundation that makes everything else better.",
    shortBio: "DPT • Mobility & Movement Specialist",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&h=600&fit=crop",
    categories: ["Mobility", "Yoga"],
    credentials: ["DPT", "CSCS", "FRC Mobility Specialist", "DNS Practitioner"],
    followerCount: 41200,
    programCount: 7,
    rating: 4.9,
    reviewCount: 1688,
    verified: true,
    featured: false,
    topProgram: "Mobility Unlocked: Full Body Protocol",
    location: "Seattle, WA",
    joinedDate: "March 2022",
    totalStudents: 27500,
    socialLinks: { instagram: "rafamoves", youtube: "RafaelMendezMobility" }
  },
  {
    id: "creator-12",
    name: "Keisha Williams",
    slug: "keisha-williams",
    handle: "@keishafitlife",
    headline: "Sustainable fat loss. Permanent results.",
    bio: "NASM-certified personal trainer and weight loss specialist with a focus on busy moms and professionals. I've helped 5,000+ women lose weight without starving, extreme diets, or hours at the gym. Sustainable, science-backed, and designed for real life.",
    shortBio: "NASM-CPT • Weight Loss & Body Composition",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=1200&h=600&fit=crop",
    categories: ["HIIT", "Nutrition"],
    credentials: [
      "NASM-CPT",
      "PN Level 1",
      "Behavior Change Specialist",
      "Pre/Postnatal Certified"
    ],
    followerCount: 89700,
    programCount: 8,
    rating: 4.8,
    reviewCount: 3812,
    verified: true,
    featured: true,
    topProgram: "Sustainable Shred: 12-Week Transformation",
    location: "Atlanta, GA",
    joinedDate: "October 2021",
    totalStudents: 63400,
    socialLinks: {
      instagram: "keishafitlife",
      youtube: "KeishaWilliamsFit",
      tiktok: "keishafitlife"
    }
  },
  {
    id: "creator-13",
    name: "Noah Park",
    slug: "noah-park",
    handle: "@noahrecovery",
    headline: "Recovery is training. Treat it that way.",
    bio: "Sports medicine practitioner and recovery specialist. I work with Olympians, NFL players, and everyday athletes who want to maximize performance through optimal recovery. My protocols cover sleep, HRV, cold therapy, and active recovery modalities.",
    shortBio: "Sports Medicine • Recovery Performance",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=600&fit=crop",
    categories: ["Mobility", "Mindfulness"],
    credentials: ["MS Sports Medicine", "ATC", "CSCS", "HRV Coach Certified"],
    followerCount: 29400,
    programCount: 4,
    rating: 4.9,
    reviewCount: 742,
    verified: true,
    featured: false,
    topProgram: "Elite Recovery System: 8-Week Protocol",
    location: "Los Angeles, CA",
    joinedDate: "July 2022",
    totalStudents: 11900,
    socialLinks: { instagram: "noahrecovery", youtube: "NoahParkRecovery" }
  },
  {
    id: "creator-14",
    name: "Bianca Torres",
    slug: "bianca-torres",
    handle: "@biancayoga",
    headline: "Deepen your practice. Expand your life.",
    bio: "Ashtanga and Vinyasa yoga teacher with 15 years of teaching experience across 3 continents. I help intermediate yogis move beyond the basics and into the deeper dimensions of the practice — advanced asanas, pranayama, and yoga philosophy.",
    shortBio: "E-RYT 500 • Ashtanga & Vinyasa",
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=1200&h=600&fit=crop",
    categories: ["Yoga", "Mindfulness"],
    credentials: [
      "E-RYT 500",
      "YACEP",
      "Ashtanga Authorized",
      "Pranayama Teacher"
    ],
    followerCount: 61400,
    programCount: 7,
    rating: 4.8,
    reviewCount: 2241,
    verified: true,
    featured: false,
    topProgram: "Ashtanga Immersion: 6-Week Deep Dive",
    location: "Barcelona, Spain",
    joinedDate: "December 2020",
    totalStudents: 33700,
    socialLinks: { instagram: "biancayoga", youtube: "BiancaTorresYoga" }
  },
  {
    id: "creator-15",
    name: "Damien Cross",
    slug: "damien-cross",
    handle: "@damienhiit",
    headline: "30 minutes. Maximum results.",
    bio: "High-performance HIIT coach and metabolic conditioning expert. I specialize in time-efficient programming for people who are short on time but serious about results. My 20-30 minute sessions are backed by EPOC science and have helped thousands transform without spending hours in the gym.",
    shortBio: "HIIT Specialist • Metabolic Conditioning",
    avatar: "https://images.unsplash.com/photo-1534614971-6be99a7a3ffd?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=1200&h=600&fit=crop",
    categories: ["HIIT", "Strength"],
    credentials: [
      "NASM-CPT",
      "HIIT Certification",
      "Metabolic Specialist",
      "TRX Trainer"
    ],
    followerCount: 76200,
    programCount: 9,
    rating: 4.7,
    reviewCount: 2938,
    verified: true,
    featured: false,
    topProgram: "MetaBurn: 30-Day Transformation",
    location: "London, UK",
    joinedDate: "April 2021",
    totalStudents: 55100,
    socialLinks: {
      instagram: "damienhiit",
      tiktok: "damienhiit",
      youtube: "DamienCrossHIIT"
    }
  },
  {
    id: "creator-16",
    name: "Yuki Tanaka",
    slug: "yuki-tanaka",
    handle: "@yukistrength",
    headline: "Strength is a skill. Learn it.",
    bio: "Olympic weightlifting coach and strength sports athlete. I coach serious lifters in the technical lifts — snatch, clean & jerk — as well as powerlifting fundamentals. If you want to move heavy weight safely and efficiently, my programs will take you there.",
    shortBio: "Olympic Weightlifting Coach • USAW",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1577221084712-45b0445d2b00?w=1200&h=600&fit=crop",
    categories: ["Strength"],
    credentials: [
      "USAW Level 2",
      "USAPL Coach",
      "MS Kinesiology",
      "IPF Technical Official"
    ],
    followerCount: 38900,
    programCount: 5,
    rating: 4.9,
    reviewCount: 1102,
    verified: true,
    featured: false,
    topProgram: "Olympic Lifting Fundamentals",
    location: "Portland, OR",
    joinedDate: "September 2022",
    totalStudents: 16800,
    socialLinks: { instagram: "yukistrength", youtube: "YukiTanakaLifting" }
  },
  {
    id: "creator-17",
    name: "Amara Jackson",
    slug: "amara-jackson",
    handle: "@amarawellness",
    headline: "Whole-body wellness. Rooted in science.",
    bio: "Integrative health coach and mindfulness teacher. I blend Eastern wellness traditions with Western performance science. My programs help high-achievers manage stress, optimize energy, and build the mental resilience that amplifies every other area of life.",
    shortBio: "Integrative Health Coach • Mindfulness Teacher",
    avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=1200&h=600&fit=crop",
    categories: ["Mindfulness", "Yoga"],
    credentials: [
      "IHC Certified",
      "RYT-200",
      "ACE Health Coach",
      "Positive Psychology Practitioner"
    ],
    followerCount: 47800,
    programCount: 6,
    rating: 4.8,
    reviewCount: 1567,
    verified: true,
    featured: false,
    topProgram: "Stress to Strength: 6-Week Mental Reset",
    location: "New York, NY",
    joinedDate: "June 2021",
    totalStudents: 28300,
    socialLinks: { instagram: "amarawellness", tiktok: "amarawellness" }
  },
  {
    id: "creator-18",
    name: "Luca Ferretti",
    slug: "luca-ferretti",
    handle: "@lucapilates",
    headline: "Precision movement for elite results.",
    bio: "Comprehensive Pilates instructor and movement therapist. Trained in classical Pilates under third-generation masters, I bring a rigorously precise approach to mat and reformer work. My programs develop the deep core stability that makes every sport and movement pattern stronger.",
    shortBio: "Comprehensive Pilates Instructor • NCPT",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&h=600&fit=crop",
    categories: ["Pilates", "Mobility"],
    credentials: [
      "NCPT",
      "ACE-CPT",
      "Classical Pilates Certified",
      "Movement Therapist"
    ],
    followerCount: 22600,
    programCount: 5,
    rating: 4.8,
    reviewCount: 788,
    verified: true,
    featured: false,
    topProgram: "Reformer Foundations: 8-Week Program",
    location: "Milan, Italy",
    joinedDate: "February 2023",
    totalStudents: 9400,
    socialLinks: { instagram: "lucapilates", youtube: "LucaFerrettiPilates" }
  },
  {
    id: "creator-19",
    name: "Simone Davis",
    slug: "simone-davis",
    handle: "@simonedances",
    headline: "Dance your way to the best shape of your life.",
    bio: "Professional dancer and certified fitness instructor. Cardio dance, Latin rhythms, and Zumba-inspired training have never felt more like a workout and less like one. My programs prove that fitness doesn't have to be boring to be effective.",
    shortBio: "Pro Dancer • Dance Fitness Instructor",
    avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=1200&h=600&fit=crop",
    categories: ["HIIT", "Mindfulness"],
    credentials: [
      "ACE Group Fitness",
      "Zumba Licensed",
      "AFAA Certified",
      "BFA Dance Performance"
    ],
    followerCount: 93100,
    programCount: 7,
    rating: 4.7,
    reviewCount: 3109,
    verified: true,
    featured: false,
    topProgram: "Dance Cardio Blast: 30-Day Challenge",
    location: "Miami, FL",
    joinedDate: "July 2021",
    totalStudents: 71200,
    socialLinks: {
      instagram: "simonedances",
      tiktok: "simonedances",
      youtube: "SimoneDancesFit"
    }
  },
  {
    id: "creator-20",
    name: "Ethan Brooks",
    slug: "ethan-brooks",
    handle: "@ethantrails",
    headline: "Conquer trails. Master the outdoors.",
    bio: "Trail running coach and adventure fitness specialist. UTMB finisher, Leadville 100 veteran. I coach trail runners and outdoor athletes with a focus on vertical climbing, technical descents, and the mental fortitude that defines ultra endurance sports.",
    shortBio: "Trail Running Coach • Ultra Endurance",
    avatar: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&h=600&fit=crop",
    categories: ["Running", "Mobility"],
    credentials: [
      "UTMB Finisher",
      "USATF Trail Coach",
      "WMT Guide",
      "Wilderness First Responder"
    ],
    followerCount: 31500,
    programCount: 5,
    rating: 4.9,
    reviewCount: 887,
    verified: true,
    featured: false,
    topProgram: "Trail Ready: 12-Week Base Building",
    location: "Bend, OR",
    joinedDate: "October 2022",
    totalStudents: 12400,
    socialLinks: { instagram: "ethantrails", youtube: "EthanBrooksTrails" }
  }
];
const MOCK_PROGRAMS = [
  {
    id: "prog-1",
    title: "Power Builder 12-Week System",
    slug: "power-builder-12-week",
    description: "The most comprehensive strength-building program available. Built around progressive overload principles and backed by sports science, this 12-week system will add serious muscle, improve your power output, and transform how you move.",
    shortDescription: "Progressive overload strength system for serious lifters",
    creatorId: "creator-1",
    creatorName: "Marcus Thompson",
    creatorAvatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=450&fit=crop",
    category: "Strength",
    difficulty: "Intermediate",
    durationWeeks: 12,
    sessionsPerWeek: 5,
    sessionDurationMinutes: 60,
    price: 149,
    originalPrice: 199,
    rating: 4.9,
    reviewCount: 1243,
    enrolledCount: 8920,
    featured: true,
    tags: ["strength", "muscle-building", "progressive-overload"],
    includes: [
      "60 video lessons",
      "Nutrition guide",
      "Progress tracker",
      "Community access"
    ],
    outcomes: [
      "Add 20-40lbs to major lifts",
      "Build visible muscle mass",
      "Master movement mechanics",
      "Develop a sustainable training mindset"
    ],
    curriculum: [
      {
        week: 1,
        title: "Foundation Phase",
        description: "Establish movement baselines, mobility screening, and neural preparation",
        lessons: [
          "Movement assessment",
          "Hip hinge patterns",
          "Upper body warm-up protocol",
          "Foundation session 1",
          "Foundation session 2",
          "Recovery protocol"
        ]
      },
      {
        week: 2,
        title: "Strength Base",
        description: "Build raw strength with compound movements at moderate intensities",
        lessons: [
          "Squat mechanics",
          "Deadlift technique",
          "Bench press fundamentals",
          "Overhead press",
          "Row variations",
          "Accessory work"
        ]
      },
      {
        week: 4,
        title: "Hypertrophy Block",
        description: "Volume accumulation for maximum muscle growth stimulus",
        lessons: [
          "Volume training principles",
          "Upper hypertrophy day",
          "Lower hypertrophy day",
          "Push/pull training",
          "Isolation techniques",
          "Progress tracking"
        ]
      },
      {
        week: 8,
        title: "Strength Block",
        description: "Intensity ramp to peak strength expression",
        lessons: [
          "Intensity periodization",
          "Heavy squat session",
          "Heavy deadlift session",
          "Pressing strength",
          "Grip and core",
          "Deload protocols"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-1")
  },
  {
    id: "prog-2",
    title: "Flow & Fire 8-Week Program",
    slug: "flow-and-fire-8-week",
    description: "Combine the power of yoga flow with high-intensity intervals. Mornings start with 20 minutes of breathwork and mobility, afternoons hit HIIT circuits that challenge every muscle. The perfect balance of build and restore.",
    shortDescription: "Yoga + HIIT fusion for total body transformation",
    creatorId: "creator-2",
    creatorName: "Maya Lin",
    creatorAvatar: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=450&fit=crop",
    category: "Yoga",
    difficulty: "All Levels",
    durationWeeks: 8,
    sessionsPerWeek: 6,
    sessionDurationMinutes: 45,
    price: 89,
    rating: 4.8,
    reviewCount: 2156,
    enrolledCount: 15420,
    featured: true,
    tags: ["yoga", "hiit", "mind-body", "flexibility"],
    includes: [
      "48 video sessions",
      "Meditation library",
      "Weekly challenges",
      "Live Q&A monthly"
    ],
    outcomes: [
      "Improved flexibility and mobility",
      "Enhanced cardiovascular fitness",
      "Better stress management",
      "Increased body awareness"
    ],
    curriculum: [
      {
        week: 1,
        title: "Awakening",
        description: "Establish your morning yoga practice and intro to HIIT principles",
        lessons: [
          "Morning flow basics",
          "Breathwork foundation",
          "Beginner HIIT circuits",
          "Restorative evening yoga",
          "Meditation intro",
          "Week review"
        ]
      },
      {
        week: 3,
        title: "Building Fire",
        description: "Increase intensity of HIIT while deepening yoga practice",
        lessons: [
          "Vinyasa flow",
          "Warrior sequences",
          "HIIT cardio blast",
          "Core yoga fusion",
          "Advanced breathwork",
          "Recovery flow"
        ]
      },
      {
        week: 6,
        title: "Integration",
        description: "Seamlessly blend yoga and HIIT into peak performance sessions",
        lessons: [
          "Power yoga HIIT hybrid",
          "Advanced flows",
          "Sprint intervals",
          "Yin and yang balance",
          "Mental performance",
          "Celebration flow"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-2")
  },
  {
    id: "prog-3",
    title: "Strong AF: Women's Power Program",
    slug: "strong-af-womens-power",
    description: "Designed specifically for women who are done with watered-down training. 10 weeks of progressive strength work, metabolic conditioning, and performance testing. You'll deadlift, squat, press, and row your way to a new level of capability.",
    shortDescription: "10 weeks of serious strength training for women",
    creatorId: "creator-3",
    creatorName: "Cardia Sarson",
    creatorAvatar: "https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800&h=450&fit=crop",
    category: "Strength",
    difficulty: "Intermediate",
    durationWeeks: 10,
    sessionsPerWeek: 4,
    sessionDurationMinutes: 55,
    price: 119,
    originalPrice: 159,
    rating: 4.9,
    reviewCount: 887,
    enrolledCount: 6240,
    featured: true,
    tags: ["women", "strength", "performance", "powerlifting"],
    includes: [
      "40 training sessions",
      "Women's nutrition guide",
      "Community Discord",
      "Progress photos protocol"
    ],
    outcomes: [
      "Deadlift bodyweight x 1.5",
      "Build functional upper body strength",
      "Shed stubborn body fat",
      "Build unshakeable confidence"
    ],
    curriculum: [
      {
        week: 1,
        title: "Power Foundation",
        description: "Strength baseline testing and fundamental movement mastery",
        lessons: [
          "Baseline testing",
          "Squat mechanics",
          "Hip hinge mastery",
          "Upper body mechanics",
          "Core activation",
          "Testing review"
        ]
      },
      {
        week: 4,
        title: "Strength Phase",
        description: "Systematic strength development with progressive loading",
        lessons: [
          "Heavy lower body",
          "Heavy upper body",
          "Olympic accessory",
          "Metabolic circuit",
          "Core and stability",
          "Performance check"
        ]
      },
      {
        week: 8,
        title: "Peak Performance",
        description: "Maximum intensity peaking and strength testing",
        lessons: [
          "Peak squat session",
          "Peak deadlift",
          "Upper body peak",
          "Metabolic peak",
          "Strength retesting",
          "Celebration"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-3")
  },
  {
    id: "prog-4",
    title: "Knockout Conditioning: 6-Week Shred",
    slug: "knockout-conditioning-6-week",
    description: "Train like a fighter, look like one too. Six weeks of boxing-inspired HIIT that torches fat, builds lean muscle, and dramatically improves your cardiovascular fitness. No boxing experience required — just the willingness to work.",
    shortDescription: "Boxing-inspired HIIT for fat loss and conditioning",
    creatorId: "creator-4",
    creatorName: "Devon Okafor",
    creatorAvatar: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=800&h=450&fit=crop",
    category: "Boxing",
    difficulty: "Intermediate",
    durationWeeks: 6,
    sessionsPerWeek: 5,
    sessionDurationMinutes: 40,
    price: 79,
    rating: 4.7,
    reviewCount: 1688,
    enrolledCount: 11830,
    featured: true,
    tags: ["boxing", "hiit", "fat-loss", "conditioning"],
    includes: [
      "30 workout videos",
      "Technique breakdowns",
      "Equipment guide",
      "Nutrition tips"
    ],
    outcomes: [
      "Lose 8-12lbs of body fat",
      "Develop real boxing fundamentals",
      "Dramatically improve cardio endurance",
      "Build lean muscle mass"
    ],
    curriculum: [
      {
        week: 1,
        title: "Fighter Foundation",
        description: "Learn the stance, guard, jab, and cross while building conditioning base",
        lessons: [
          "Boxing stance basics",
          "Jab and cross",
          "Footwork fundamentals",
          "Conditioning circuit 1",
          "Shadowboxing flow",
          "Week 1 assessment"
        ]
      },
      {
        week: 3,
        title: "Combination Building",
        description: "Learn multi-punch combinations and increase conditioning intensity",
        lessons: [
          "Hook mechanics",
          "Uppercut technique",
          "3-punch combinations",
          "Heavy bag work",
          "Defense basics",
          "HIIT escalation"
        ]
      },
      {
        week: 6,
        title: "Fighter Fitness",
        description: "Full fighter workout intensity with competition-style conditioning",
        lessons: [
          "Fight prep conditioning",
          "Full combination flow",
          "Sparring drills",
          "Peak intensity HIIT",
          "Technical mastery",
          "Fighter finisher"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-4")
  },
  {
    id: "prog-5",
    title: "Fuel Like An Athlete: 90-Day Plan",
    slug: "fuel-like-an-athlete-90-day",
    description: "Learn the science of sports nutrition in a practical, sustainable way. This 90-day coaching program covers macros, meal timing, supplementation, and recovery nutrition. Includes weekly check-ins, meal plans, and recipe library.",
    shortDescription: "Science-backed nutrition coaching for peak performance",
    creatorId: "creator-5",
    creatorName: "Priya Nair",
    creatorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=450&fit=crop",
    category: "Nutrition",
    difficulty: "All Levels",
    durationWeeks: 12,
    sessionsPerWeek: 7,
    sessionDurationMinutes: 20,
    price: 199,
    originalPrice: 249,
    rating: 4.8,
    reviewCount: 512,
    enrolledCount: 3890,
    featured: false,
    tags: ["nutrition", "meal-planning", "performance", "science"],
    includes: [
      "90-day meal plans",
      "150+ recipes",
      "Supplement guide",
      "Bi-weekly coaching calls"
    ],
    outcomes: [
      "Understand macros and meal timing",
      "Build a sustainable eating plan",
      "Improve energy and recovery",
      "Optimize body composition"
    ],
    curriculum: [
      {
        week: 1,
        title: "Nutrition Foundations",
        description: "Understanding calories, macros, and your unique metabolic needs",
        lessons: [
          "Calorie basics",
          "Macro breakdown",
          "TDEE calculation",
          "Food quality principles",
          "Meal prep basics",
          "Week 1 food log review"
        ]
      },
      {
        week: 5,
        title: "Performance Nutrition",
        description: "Timing nutrients around training for optimal performance",
        lessons: [
          "Pre-workout nutrition",
          "Intra-workout fueling",
          "Post-workout recovery meals",
          "Hydration protocols",
          "Supplement stack basics",
          "Progress assessment"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-5")
  },
  {
    id: "prog-6",
    title: "Zero to 5K: 8-Week Beginner Plan",
    slug: "zero-to-5k-8-week",
    description: "Go from couch to crossing the finish line in 8 weeks. This progressive running plan has turned thousands of non-runners into proud 5K finishers. Includes run/walk intervals, pacing guidance, injury prevention, and race-day strategy.",
    shortDescription: "8-week plan to run your first 5K",
    creatorId: "creator-6",
    creatorName: "James Whitfield",
    creatorAvatar: "https://images.unsplash.com/photo-1530137073521-2f0c1d1e2d29?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1483721310020-03333e577078?w=800&h=450&fit=crop",
    category: "Running",
    difficulty: "Beginner",
    durationWeeks: 8,
    sessionsPerWeek: 3,
    sessionDurationMinutes: 35,
    price: 49,
    rating: 4.9,
    reviewCount: 1902,
    enrolledCount: 22100,
    featured: false,
    tags: ["running", "beginner", "5k", "cardio"],
    includes: [
      "24 guided runs",
      "GPS app integration",
      "Injury prevention library",
      "Finisher certificate"
    ],
    outcomes: [
      "Run 5K non-stop",
      "Build aerobic base",
      "Develop proper running form",
      "Finish your first race"
    ],
    curriculum: [
      {
        week: 1,
        title: "First Steps",
        description: "Walk/run intervals to build aerobic base without injury",
        lessons: [
          "Run 1: 20min walk/run",
          "Rest and recovery day",
          "Run 2: 22min walk/run",
          "Active recovery walk",
          "Run 3: 25min walk/run",
          "Weekly debrief"
        ]
      },
      {
        week: 5,
        title: "Building Momentum",
        description: "Longer continuous runs as walk intervals reduce",
        lessons: [
          "20min continuous run",
          "Easy recovery run",
          "25min continuous run",
          "Strength supplement",
          "Tempo intervals",
          "Progress assessment"
        ]
      },
      {
        week: 8,
        title: "Race Ready",
        description: "Final prep, taper, and race-day strategy",
        lessons: [
          "Shakeout run",
          "Race prep mental skills",
          "Equipment check",
          "Race simulation",
          "Taper run",
          "Race day!"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-6")
  },
  {
    id: "prog-7",
    title: "30-Day Mind-Body Reset",
    slug: "30-day-mind-body-reset",
    description: "A complete reset for your nervous system, body, and mindset. Each day includes morning yoga, breathwork practice, and an evening meditation. By day 30, you'll sleep better, feel calmer, and move with more ease than you have in years.",
    shortDescription: "Daily yoga, breathwork & meditation for deep reset",
    creatorId: "creator-7",
    creatorName: "Sofia Reyes",
    creatorAvatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=450&fit=crop",
    category: "Mindfulness",
    difficulty: "All Levels",
    durationWeeks: 4,
    sessionsPerWeek: 7,
    sessionDurationMinutes: 30,
    price: 67,
    rating: 4.8,
    reviewCount: 1341,
    enrolledCount: 9760,
    featured: false,
    tags: ["mindfulness", "yoga", "meditation", "stress-relief"],
    includes: [
      "30 daily practices",
      "Sleep protocol",
      "Journal prompts",
      "Community support"
    ],
    outcomes: [
      "Reduce cortisol and stress",
      "Improve sleep quality",
      "Develop daily meditation habit",
      "Restore nervous system balance"
    ],
    curriculum: [
      {
        week: 1,
        title: "Arriving",
        description: "Establish daily rhythm with gentle yoga and basic meditation",
        lessons: [
          "Day 1: Arriving breath",
          "Day 2: Body scan",
          "Day 3: Morning sun salutation",
          "Day 4: Evening wind-down",
          "Day 5: Loving kindness",
          "Day 6: Full reset day",
          "Day 7: Week reflection"
        ]
      },
      {
        week: 3,
        title: "Deepening",
        description: "Longer practices and more advanced breathwork techniques",
        lessons: [
          "Extended morning flow",
          "Advanced pranayama",
          "Yoga nidra intro",
          "Challenging postures",
          "Mantra meditation",
          "Extended silence",
          "Halfway milestone"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-7")
  },
  {
    id: "prog-8",
    title: "Athlete Foundation: 16-Week Elite System",
    slug: "athlete-foundation-16-week",
    description: "The flagship program. 16 weeks of periodized training that builds you from the ground up — mobility assessment, strength foundation, power development, and athletic performance. Used by professional athletes and serious amateurs alike.",
    shortDescription: "16-week elite periodized system for serious athletes",
    creatorId: "creator-8",
    creatorName: "Chris Johnson",
    creatorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=800&h=450&fit=crop",
    category: "Strength",
    difficulty: "Advanced",
    durationWeeks: 16,
    sessionsPerWeek: 5,
    sessionDurationMinutes: 75,
    price: 249,
    originalPrice: 349,
    rating: 4.9,
    reviewCount: 2103,
    enrolledCount: 7340,
    featured: true,
    tags: ["elite", "performance", "periodization", "athletes"],
    includes: [
      "80 video sessions",
      "Athlete assessment",
      "Nutrition periodization",
      "Monthly 1:1 call"
    ],
    outcomes: [
      "Achieve elite-level performance metrics",
      "Develop complete athleticism",
      "Prevent injury through movement mastery",
      "Compete at your best"
    ],
    curriculum: [
      {
        week: 1,
        title: "Assessment Block",
        description: "Comprehensive movement and performance screening",
        lessons: [
          "Mobility screen",
          "Strength testing",
          "Power metrics",
          "Movement patterns",
          "Training capacity test",
          "Assessment debrief"
        ]
      },
      {
        week: 4,
        title: "Foundation Block",
        description: "Build the structural and movement foundation for elite training",
        lessons: [
          "Movement quality day",
          "Lower foundation",
          "Upper foundation",
          "Conditioning base",
          "Power intro",
          "Foundation test"
        ]
      },
      {
        week: 10,
        title: "Development Block",
        description: "Systematic strength and power development",
        lessons: [
          "Max strength lower",
          "Max strength upper",
          "Power development",
          "Athletic conditioning",
          "Technical skill",
          "Weekly test"
        ]
      },
      {
        week: 14,
        title: "Performance Block",
        description: "Peak performance expression and competition preparation",
        lessons: [
          "Performance lower",
          "Performance upper",
          "Explosive power",
          "Competition simulation",
          "Technical refinement",
          "Peak assessment"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-8")
  },
  {
    id: "prog-9",
    title: "HIIT Ignite: 4-Week Fat Burner",
    slug: "hiit-ignite-4-week",
    description: "Maximum results in minimum time. 4 weeks of science-backed HIIT protocols that keep your metabolism elevated for 24 hours post-workout. 25-35 minute sessions you can do anywhere, with zero equipment required.",
    shortDescription: "No-equipment HIIT for maximum fat loss in 4 weeks",
    creatorId: "creator-1",
    creatorName: "Marcus Thompson",
    creatorAvatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=800&h=450&fit=crop",
    category: "HIIT",
    difficulty: "Intermediate",
    durationWeeks: 4,
    sessionsPerWeek: 5,
    sessionDurationMinutes: 30,
    price: 49,
    rating: 4.8,
    reviewCount: 3211,
    enrolledCount: 28400,
    featured: false,
    tags: ["hiit", "fat-loss", "no-equipment", "home-workout"],
    includes: [
      "20 workout videos",
      "Cardio escalation protocol",
      "Nutrition cheat sheet",
      "Progress tracker"
    ],
    outcomes: [
      "Lose 5-10lbs in 4 weeks",
      "Boost resting metabolic rate",
      "Build functional fitness anywhere",
      "Develop HIIT mental toughness"
    ],
    curriculum: [
      {
        week: 1,
        title: "Ignition",
        description: "Introduce HIIT protocols and establish intensity baselines",
        lessons: [
          "HIIT intro",
          "Circuit 1",
          "Active recovery",
          "Circuit 2",
          "AMRAP challenge",
          "Week debrief"
        ]
      },
      {
        week: 3,
        title: "Maximum Burn",
        description: "Peak HIIT intensity and longest sessions of the program",
        lessons: [
          "Tabata blast",
          "Pyramid intervals",
          "Full-body circuit",
          "Cardio endurance",
          "EMOM challenge",
          "Peak assessment"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-9")
  },
  {
    id: "prog-10",
    title: "Pilates Core Transformation",
    slug: "pilates-core-transformation",
    description: "6 weeks of progressive Pilates designed to rebuild your deep core, improve posture, and eliminate back pain. Goes beyond basic Pilates into functional movement patterns that carry over to everything you do in and out of the gym.",
    shortDescription: "6 weeks of progressive Pilates for core and posture",
    creatorId: "creator-7",
    creatorName: "Sofia Reyes",
    creatorAvatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=450&fit=crop",
    category: "Pilates",
    difficulty: "Beginner",
    durationWeeks: 6,
    sessionsPerWeek: 4,
    sessionDurationMinutes: 40,
    price: 79,
    originalPrice: 99,
    rating: 4.7,
    reviewCount: 688,
    enrolledCount: 5120,
    featured: false,
    tags: ["pilates", "core", "posture", "back-pain"],
    includes: [
      "24 video classes",
      "Equipment guide",
      "Posture assessment",
      "Follow-along workouts"
    ],
    outcomes: [
      "Eliminate chronic back pain",
      "Improve posture and alignment",
      "Develop deep core strength",
      "Enhance body-mind connection"
    ],
    curriculum: [
      {
        week: 1,
        title: "Core Activation",
        description: "Awaken deep stabilizers and establish Pilates principles",
        lessons: [
          "Pilates principles",
          "Spine articulation",
          "Pelvic stability",
          "Breathing and core",
          "Roll-up progression",
          "Week 1 assessment"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-10")
  },
  {
    id: "prog-11",
    title: "Marathon Ready: 18-Week Plan",
    slug: "marathon-ready-18-week",
    description: "From half marathon fitness to full marathon finisher in 18 weeks. Built on years of coaching data, this plan balances mileage building, speed work, long runs, and recovery in the optimal ratio. GPS-trackable and fully periodized.",
    shortDescription: "18-week full marathon coaching program",
    creatorId: "creator-6",
    creatorName: "James Whitfield",
    creatorAvatar: "https://images.unsplash.com/photo-1530137073521-2f0c1d1e2d29?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=450&fit=crop",
    category: "Running",
    difficulty: "Advanced",
    durationWeeks: 18,
    sessionsPerWeek: 5,
    sessionDurationMinutes: 60,
    price: 129,
    rating: 4.9,
    reviewCount: 946,
    enrolledCount: 4580,
    featured: false,
    tags: ["marathon", "running", "advanced", "race-prep"],
    includes: [
      "18-week GPS plan",
      "Race strategy guide",
      "Fueling protocol",
      "Weekly coach check-ins"
    ],
    outcomes: [
      "Finish a full marathon",
      "PR your race time",
      "Optimize race-day fueling",
      "Build mental endurance"
    ],
    curriculum: [
      {
        week: 1,
        title: "Base Building",
        description: "Establish aerobic foundation with easy mileage and movement prep",
        lessons: [
          "Easy base run",
          "Cross-training",
          "Medium long run",
          "Recovery run",
          "Long run 12-14 miles",
          "Weekly debrief"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-11")
  },
  {
    id: "prog-12",
    title: "Combat HIIT: Boxing Foundations",
    slug: "combat-hiit-boxing-foundations",
    description: "Learn real boxing fundamentals while getting the workout of your life. Jabs, crosses, hooks, uppercuts — plus defensive footwork and combinations. By the end you'll have real skills, serious cardio, and a new obsession.",
    shortDescription: "Real boxing skills + elite conditioning in one program",
    creatorId: "creator-4",
    creatorName: "Devon Okafor",
    creatorAvatar: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&h=450&fit=crop",
    category: "Boxing",
    difficulty: "Beginner",
    durationWeeks: 8,
    sessionsPerWeek: 4,
    sessionDurationMinutes: 45,
    price: 89,
    rating: 4.8,
    reviewCount: 1023,
    enrolledCount: 8760,
    featured: false,
    tags: ["boxing", "beginner", "technique", "fitness"],
    includes: [
      "32 technique videos",
      "Combination drills library",
      "Heavy bag guide",
      "Conditioning circuits"
    ],
    outcomes: [
      "Master 4 basic punches",
      "Execute real combinations",
      "Dramatically improve cardio",
      "Gain unshakeable confidence"
    ],
    curriculum: [
      {
        week: 1,
        title: "The Fundamentals",
        description: "Stance, guard, jab, and cross mastery",
        lessons: [
          "Orthodox stance",
          "Guard position",
          "Jab technique",
          "Cross technique",
          "Jab-cross combo",
          "Shadowboxing basics"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-12")
  },
  {
    id: "prog-13",
    title: "FTP Builder: 12-Week Power Plan",
    slug: "ftp-builder-12-week",
    description: "Systematically raise your FTP and cycling power through scientifically structured intervals, base-building rides, and race simulations. Compatible with any smart trainer or power meter.",
    shortDescription: "Power-based cycling training to raise your FTP",
    creatorId: "creator-9",
    creatorName: "Tyler Brooks",
    creatorAvatar: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=450&fit=crop",
    category: "Cycling",
    difficulty: "Intermediate",
    durationWeeks: 12,
    sessionsPerWeek: 4,
    sessionDurationMinutes: 75,
    price: 99,
    rating: 4.8,
    reviewCount: 421,
    enrolledCount: 3200,
    featured: false,
    tags: ["cycling", "power", "ftp", "endurance"],
    includes: [
      "48 structured workouts",
      "Power zone guide",
      "Nutrition for cyclists",
      "FTP test protocol"
    ],
    outcomes: [
      "Raise FTP by 15-25%",
      "Build aerobic engine",
      "Develop race-specific fitness",
      "Improve climbing power"
    ],
    curriculum: [
      {
        week: 1,
        title: "FTP Testing & Base",
        description: "Establish baseline power and begin aerobic base building",
        lessons: [
          "FTP Ramp Test",
          "Zone 2 Base Ride 45min",
          "Sweet Spot Intro",
          "Recovery Spin",
          "Endurance Ride 60min",
          "Training Review"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-13")
  },
  {
    id: "prog-14",
    title: "Metabolic Reset: 90-Day Nutrition System",
    slug: "metabolic-reset-90-day",
    description: "A comprehensive 90-day nutrition program designed to reset your metabolism, eliminate inflammation, and optimize your body composition. Evidence-based protocols including elimination phases, reintroduction, and long-term maintenance.",
    shortDescription: "90-day nutrition reset for sustainable body transformation",
    creatorId: "creator-10",
    creatorName: "Aaliya Hassan",
    creatorAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&h=450&fit=crop",
    category: "Nutrition",
    difficulty: "Beginner",
    durationWeeks: 12,
    sessionsPerWeek: 7,
    sessionDurationMinutes: 15,
    price: 179,
    originalPrice: 229,
    rating: 4.9,
    reviewCount: 688,
    enrolledCount: 4120,
    featured: false,
    tags: ["nutrition", "metabolism", "inflammation", "sustainable"],
    includes: [
      "90-day meal plan",
      "200+ recipes",
      "Gut health guide",
      "Bi-weekly live coaching"
    ],
    outcomes: [
      "Reset metabolism",
      "Reduce chronic inflammation",
      "Achieve optimal body composition",
      "Build lasting healthy habits"
    ],
    curriculum: [
      {
        week: 1,
        title: "Clean Slate",
        description: "Elimination phase to identify inflammatory foods and reset gut health",
        lessons: [
          "Phase 1 overview",
          "Food sensitivity basics",
          "Clean slate meal prep",
          "Hydration protocol",
          "Sleep & metabolism",
          "Day 7 check-in"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-14")
  },
  {
    id: "prog-15",
    title: "Mobility Unlocked: Full Body Protocol",
    slug: "mobility-unlocked-full-body",
    description: "A systematic 10-week mobility program that addresses every major joint and fascial chain. Based on FRC and DNS principles, this program builds functional range of motion that transfers directly to sport, gym, and daily life.",
    shortDescription: "10-week systematic mobility program for every joint",
    creatorId: "creator-11",
    creatorName: "Rafael Mendez",
    creatorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=450&fit=crop",
    category: "Mobility",
    difficulty: "All Levels",
    durationWeeks: 10,
    sessionsPerWeek: 5,
    sessionDurationMinutes: 35,
    price: 89,
    rating: 4.9,
    reviewCount: 812,
    enrolledCount: 5640,
    featured: false,
    tags: ["mobility", "flexibility", "joint-health", "pain-free"],
    includes: [
      "50 mobility sessions",
      "Joint health guide",
      "Pain assessment tool",
      "Corrective exercise library"
    ],
    outcomes: [
      "Eliminate movement restrictions",
      "Achieve pain-free training",
      "Improve athletic performance",
      "Develop lasting joint health"
    ],
    curriculum: [
      {
        week: 1,
        title: "Hip & Ankle",
        description: "Address the two most commonly restricted joints affecting all movement",
        lessons: [
          "Hip 90/90 protocol",
          "Ankle dorsiflexion",
          "Hip capsule work",
          "Deep hip flexors",
          "Ankle stability",
          "Assessment"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-15")
  },
  {
    id: "prog-16",
    title: "Sustainable Shred: 12-Week Transformation",
    slug: "sustainable-shred-12-week",
    description: "Lose weight sustainably without starving, extreme restriction, or endless cardio. Keisha's proven 12-week approach combines targeted resistance training, smart nutrition, and behavior change strategies for results that actually last.",
    shortDescription: "Sustainable fat loss with resistance training and smart nutrition",
    creatorId: "creator-12",
    creatorName: "Keisha Williams",
    creatorAvatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800&h=450&fit=crop",
    category: "HIIT",
    difficulty: "Beginner",
    durationWeeks: 12,
    sessionsPerWeek: 4,
    sessionDurationMinutes: 45,
    price: 97,
    originalPrice: 147,
    rating: 4.8,
    reviewCount: 1822,
    enrolledCount: 14200,
    featured: false,
    tags: ["fat-loss", "women", "sustainable", "transformation"],
    includes: [
      "48 workout videos",
      "Nutrition guide",
      "Meal prep templates",
      "Behavior coaching modules"
    ],
    outcomes: [
      "Lose 10-20lbs sustainably",
      "Build lean muscle tone",
      "Develop healthy eating habits",
      "Maintain results long-term"
    ],
    curriculum: [
      {
        week: 1,
        title: "Foundations",
        description: "Establish baseline habits and introduce training fundamentals",
        lessons: [
          "Movement audit",
          "Workout 1: Lower body",
          "Nutrition module 1",
          "Workout 2: Upper body",
          "Active recovery",
          "Week 1 debrief"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-16")
  },
  {
    id: "prog-17",
    title: "Elite Recovery System: 8-Week Protocol",
    slug: "elite-recovery-system-8-week",
    description: "Learn the recovery strategies used by elite athletes. 8 weeks of structured protocols covering sleep optimization, cold therapy, HRV monitoring, active recovery, and supplementation. Increase your training output by 20-30% through superior recovery.",
    shortDescription: "Elite athlete recovery protocols for maximum performance",
    creatorId: "creator-13",
    creatorName: "Noah Park",
    creatorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=450&fit=crop",
    category: "Mobility",
    difficulty: "All Levels",
    durationWeeks: 8,
    sessionsPerWeek: 7,
    sessionDurationMinutes: 25,
    price: 119,
    rating: 4.9,
    reviewCount: 398,
    enrolledCount: 2800,
    featured: false,
    tags: ["recovery", "sleep", "hrv", "performance"],
    includes: [
      "56 daily protocols",
      "HRV tracking guide",
      "Cold therapy manual",
      "Sleep optimization course"
    ],
    outcomes: [
      "Improve sleep quality by 40%",
      "Reduce muscle soreness",
      "Increase training frequency",
      "Optimize HRV baseline"
    ],
    curriculum: [
      {
        week: 1,
        title: "Recovery Foundations",
        description: "Assess current recovery quality and establish baseline protocols",
        lessons: [
          "HRV baseline testing",
          "Sleep audit",
          "Cold exposure intro",
          "Active recovery session",
          "Breathwork for recovery",
          "Week 1 metrics review"
        ]
      }
    ],
    reviews: MOCK_REVIEWS.filter((r) => r.programId === "prog-17")
  },
  {
    id: "prog-18",
    title: "Ashtanga Immersion: 6-Week Deep Dive",
    slug: "ashtanga-immersion-6-week",
    description: "Go deeper into Ashtanga yoga with structured practice guides, detailed alignment cues, and the philosophy behind the primary series. Whether you're transitioning from Vinyasa or deepening an existing Ashtanga practice, this is your definitive guide.",
    shortDescription: "Deep-dive into Ashtanga primary series and philosophy",
    creatorId: "creator-14",
    creatorName: "Bianca Torres",
    creatorAvatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=800&h=450&fit=crop",
    category: "Yoga",
    difficulty: "Intermediate",
    durationWeeks: 6,
    sessionsPerWeek: 5,
    sessionDurationMinutes: 60,
    price: 109,
    rating: 4.8,
    reviewCount: 534,
    enrolledCount: 3410,
    featured: false,
    tags: ["ashtanga", "yoga", "primary-series", "philosophy"],
    includes: [
      "30 practice sessions",
      "Philosophy lectures",
      "Alignment breakdowns",
      "Community Mysore practice"
    ],
    outcomes: [
      "Complete primary series",
      "Understand Ashtanga philosophy",
      "Build a self-practice",
      "Deepen body-breath connection"
    ],
    curriculum: [
      {
        week: 1,
        title: "Standing Series",
        description: "Perfect the standing postures that form the foundation of Ashtanga",
        lessons: [
          "Surya Namaskar A",
          "Surya Namaskar B",
          "Standing sequence part 1",
          "Standing sequence part 2",
          "Closing sequence",
          "Philosophy class 1"
        ]
      }
    ],
    reviews: []
  },
  {
    id: "prog-19",
    title: "MetaBurn: 30-Day Transformation",
    slug: "metaburn-30-day",
    description: "30 days. 30 minutes per day. Complete body transformation. Damien's metabolic conditioning system uses proven AMRAP, EMOM, and Tabata protocols to maximize EPOC and burn fat long after your workout ends. Every session under 35 minutes.",
    shortDescription: "30 days of science-backed metabolic conditioning",
    creatorId: "creator-15",
    creatorName: "Damien Cross",
    creatorAvatar: "https://images.unsplash.com/photo-1534614971-6be99a7a3ffd?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=800&h=450&fit=crop",
    category: "HIIT",
    difficulty: "Intermediate",
    durationWeeks: 4,
    sessionsPerWeek: 7,
    sessionDurationMinutes: 30,
    price: 59,
    rating: 4.7,
    reviewCount: 1402,
    enrolledCount: 19300,
    featured: false,
    tags: ["hiit", "metcon", "fat-loss", "30-day"],
    includes: [
      "30 workout videos",
      "Nutrition blueprint",
      "Progress photos guide",
      "Rest day protocols"
    ],
    outcomes: [
      "Lose 5-8lbs in 30 days",
      "Boost metabolism",
      "Build functional strength",
      "Develop mental toughness"
    ],
    curriculum: [
      {
        week: 1,
        title: "Ignition",
        description: "Introduce MetaBurn protocols and build work capacity",
        lessons: [
          "Tabata intro",
          "AMRAP circuit 1",
          "EMOM session",
          "Active rest",
          "Full MetaBurn session",
          "Rest day mobility",
          "Week 1 debrief"
        ]
      }
    ],
    reviews: []
  },
  {
    id: "prog-20",
    title: "Olympic Lifting Fundamentals",
    slug: "olympic-lifting-fundamentals",
    description: "Master the snatch and clean & jerk from scratch. Yuki's technically precise coaching covers every phase of the Olympic lifts with drill progressions, slow-motion breakdowns, and programming designed for rapid technical improvement.",
    shortDescription: "Technical Olympic weightlifting for all levels",
    creatorId: "creator-16",
    creatorName: "Yuki Tanaka",
    creatorAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1577221084712-45b0445d2b00?w=800&h=450&fit=crop",
    category: "Strength",
    difficulty: "Beginner",
    durationWeeks: 10,
    sessionsPerWeek: 4,
    sessionDurationMinutes: 60,
    price: 119,
    rating: 4.9,
    reviewCount: 541,
    enrolledCount: 4210,
    featured: false,
    tags: ["olympic-lifting", "snatch", "clean-jerk", "technique"],
    includes: [
      "40 technique sessions",
      "Drill library",
      "Programming guide",
      "Video analysis tips"
    ],
    outcomes: [
      "Execute safe snatch technique",
      "Master clean & jerk fundamentals",
      "Develop explosive power",
      "Understand programming principles"
    ],
    curriculum: [
      {
        week: 1,
        title: "The Snatch Foundation",
        description: "Snatch grip, positions, and foundational drills",
        lessons: [
          "Snatch grip and setup",
          "Scarecrow drill",
          "Snatch pull",
          "Overhead squat",
          "Hang power snatch",
          "Week 1 review"
        ]
      }
    ],
    reviews: []
  },
  {
    id: "prog-21",
    title: "Stress to Strength: 6-Week Mental Reset",
    slug: "stress-to-strength-6-week",
    description: "Designed for high-achievers running on empty. 6 weeks of integrative practices — nervous system regulation, mindful movement, journaling protocols, and evidence-based stress reduction — to help you perform at your best without burning out.",
    shortDescription: "Evidence-based stress reduction for high performers",
    creatorId: "creator-17",
    creatorName: "Amara Jackson",
    creatorAvatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=800&h=450&fit=crop",
    category: "Mindfulness",
    difficulty: "All Levels",
    durationWeeks: 6,
    sessionsPerWeek: 6,
    sessionDurationMinutes: 20,
    price: 79,
    rating: 4.8,
    reviewCount: 687,
    enrolledCount: 5280,
    featured: false,
    tags: ["stress", "mindfulness", "burnout", "high-performance"],
    includes: [
      "36 daily practices",
      "Nervous system guide",
      "Journal workbook",
      "Breathwork library"
    ],
    outcomes: [
      "Reduce stress by 50%+",
      "Build mental resilience",
      "Improve focus and clarity",
      "Develop sustainable high performance"
    ],
    curriculum: [
      {
        week: 1,
        title: "Understanding Stress",
        description: "Learn the neuroscience of stress and establish regulation baseline",
        lessons: [
          "Stress response science",
          "HRV and your nervous system",
          "Breath regulation practice",
          "Body scan for stress",
          "Journaling protocol",
          "Week 1 stress assessment"
        ]
      }
    ],
    reviews: []
  },
  {
    id: "prog-22",
    title: "Dance Cardio Blast: 30-Day Challenge",
    slug: "dance-cardio-blast-30-day",
    description: "30 days of Latin-inspired cardio dance that burns 400-600 calories per session without feeling like exercise. Simone breaks down every routine step-by-step so beginners can keep up while advanced dancers get challenged. The most fun you'll ever have working out.",
    shortDescription: "Latin dance cardio that makes fitness feel like a party",
    creatorId: "creator-19",
    creatorName: "Simone Davis",
    creatorAvatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=800&h=450&fit=crop",
    category: "HIIT",
    difficulty: "All Levels",
    durationWeeks: 4,
    sessionsPerWeek: 6,
    sessionDurationMinutes: 40,
    price: 47,
    rating: 4.7,
    reviewCount: 1556,
    enrolledCount: 24800,
    featured: false,
    tags: ["dance", "cardio", "latin", "fun"],
    includes: [
      "30 dance videos",
      "Step-by-step breakdowns",
      "Playlist downloads",
      "30-day calendar"
    ],
    outcomes: [
      "Lose 5-8lbs in 30 days",
      "Improve coordination and rhythm",
      "Build cardiovascular fitness",
      "Have the most fun exercising ever"
    ],
    curriculum: [
      {
        week: 1,
        title: "Salsa Fundamentals",
        description: "Learn the basic salsa steps that form the foundation of all routines",
        lessons: [
          "Basic salsa step",
          "Side-to-side rhythm",
          "Cumbia intro",
          "Merengue march",
          "Combo routine 1",
          "Full session blast"
        ]
      }
    ],
    reviews: []
  },
  {
    id: "prog-23",
    title: "Trail Ready: 12-Week Base Building",
    slug: "trail-ready-12-week",
    description: "Transition from road running to trail running with Ethan's proven base-building approach. 12 weeks of progressive trail-specific training covering vertical climbing, technical descents, plyometrics, and the mental game of ultra trail running.",
    shortDescription: "12-week base building program for trail runners",
    creatorId: "creator-20",
    creatorName: "Ethan Brooks",
    creatorAvatar: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=450&fit=crop",
    category: "Running",
    difficulty: "Intermediate",
    durationWeeks: 12,
    sessionsPerWeek: 5,
    sessionDurationMinutes: 55,
    price: 89,
    rating: 4.9,
    reviewCount: 412,
    enrolledCount: 3180,
    featured: false,
    tags: ["trail-running", "ultra", "hiking", "endurance"],
    includes: [
      "60 training sessions",
      "Trail technique videos",
      "Gear guide",
      "Race selection guide"
    ],
    outcomes: [
      "Complete first trail race",
      "Build vertical-specific fitness",
      "Master technical descents",
      "Develop ultra mindset"
    ],
    curriculum: [
      {
        week: 1,
        title: "Trail Introduction",
        description: "Road to trail transition with focus on terrain adaptation",
        lessons: [
          "Trail intro run 30min",
          "Plyometric basics",
          "Climbing drill session",
          "Recovery trail walk",
          "Technical terrain intro",
          "Week 1 debrief"
        ]
      }
    ],
    reviews: []
  },
  {
    id: "prog-24",
    title: "Reformer Foundations: 8-Week Program",
    slug: "reformer-foundations-8-week",
    description: "Master the Pilates reformer with Luca's precisely structured foundation program. Learn every fundamental exercise, spring configuration, and movement principle that makes the reformer the most powerful tool in Pilates. Ideal for studio members and home reformer owners.",
    shortDescription: "Master the Pilates reformer from foundations up",
    creatorId: "creator-18",
    creatorName: "Luca Ferretti",
    creatorAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=450&fit=crop",
    category: "Pilates",
    difficulty: "Beginner",
    durationWeeks: 8,
    sessionsPerWeek: 4,
    sessionDurationMinutes: 45,
    price: 99,
    rating: 4.8,
    reviewCount: 334,
    enrolledCount: 2190,
    featured: false,
    tags: ["pilates", "reformer", "foundations", "precision"],
    includes: [
      "32 reformer sessions",
      "Spring guide",
      "Equipment setup video",
      "Classical repertoire guide"
    ],
    outcomes: [
      "Master reformer fundamentals",
      "Build core control and stability",
      "Understand classical Pilates",
      "Develop precision movement"
    ],
    curriculum: [
      {
        week: 1,
        title: "Reformer Orientation",
        description: "Learn the machine, springs, and foundational exercises",
        lessons: [
          "Equipment orientation",
          "Footwork series",
          "Hundred prep",
          "Leg circles",
          "Short spine",
          "Week 1 class"
        ]
      }
    ],
    reviews: []
  }
];
const MOCK_TESTIMONIALS = [
  {
    id: "test-1",
    userName: "Jamie O.",
    userAvatar: "https://randomuser.me/api/portraits/women/1.jpg",
    programTitle: "Power Builder 12-Week System",
    creatorName: "Marcus Thompson",
    rating: 5,
    text: "I've tried dozens of programs. This is the one that actually changed my life. Added 40lbs to my deadlift in 12 weeks and finally understood how to train intelligently.",
    date: "March 2026",
    metric: "+40lbs",
    metricLabel: "Deadlift PR"
  },
  {
    id: "test-2",
    userName: "Herdknot F.",
    userAvatar: "https://randomuser.me/api/portraits/men/2.jpg",
    programTitle: "Flow & Fire 8-Week Program",
    creatorName: "Maya Lin",
    rating: 5,
    text: "The community here is unbelievable. Maya responds to questions, the other members share their wins, and the workouts are genuinely fun. I haven't missed a day in 6 weeks.",
    date: "February 2026",
    metric: "0 days",
    metricLabel: "Missed in 6 weeks"
  },
  {
    id: "test-3",
    userName: "Rory M.",
    userAvatar: "https://randomuser.me/api/portraits/men/3.jpg",
    programTitle: "Zero to 5K",
    creatorName: "James Whitfield",
    rating: 5,
    text: "Ran my first 5K last weekend. 6 months ago I couldn't run a block without stopping. The way James structured the plan made it feel completely achievable.",
    date: "April 2026",
    metric: "5K",
    metricLabel: "First Finish Line"
  },
  {
    id: "test-4",
    userName: "Alexa P.",
    userAvatar: "https://randomuser.me/api/portraits/women/4.jpg",
    programTitle: "Strong AF: Women's Power Program",
    creatorName: "Cardia Sarson",
    rating: 5,
    text: "Finally a program that doesn't treat women like they need to tone and not build muscle. I'm stronger, faster, and more confident than I've ever been in my life.",
    date: "March 2026",
    metric: "2x BW",
    metricLabel: "Deadlift Achieved"
  }
];
const MOCK_USER_PROGRESS = [
  {
    programId: "prog-2",
    programTitle: "Flow & Fire 8-Week Program",
    creatorName: "Maya Lin",
    coverImage: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&h=225&fit=crop",
    progressPercent: 62,
    sessionsCompleted: 30,
    totalSessions: 48,
    lastActivityDate: "Today",
    streak: 8
  },
  {
    programId: "prog-1",
    programTitle: "Power Builder 12-Week System",
    creatorName: "Marcus Thompson",
    coverImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=225&fit=crop",
    progressPercent: 25,
    sessionsCompleted: 15,
    totalSessions: 60,
    lastActivityDate: "Yesterday",
    streak: 3
  },
  {
    programId: "prog-7",
    programTitle: "30-Day Mind-Body Reset",
    creatorName: "Sofia Reyes",
    coverImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=225&fit=crop",
    progressPercent: 90,
    sessionsCompleted: 27,
    totalSessions: 30,
    lastActivityDate: "2 days ago",
    streak: 14
  }
];
const MOCK_UPCOMING_SESSIONS = [
  {
    id: "sess-1",
    title: "Upper Body Strength Session",
    programTitle: "Power Builder 12-Week System",
    creatorName: "Marcus Thompson",
    creatorAvatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop",
    scheduledAt: "Today at 7:00 AM",
    durationMinutes: 60,
    type: "recorded",
    thumbnailUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&h=168&fit=crop"
  },
  {
    id: "sess-2",
    title: "Morning Flow + Breathwork",
    programTitle: "Flow & Fire 8-Week Program",
    creatorName: "Maya Lin",
    creatorAvatar: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=100&h=100&fit=crop",
    scheduledAt: "Tomorrow at 6:30 AM",
    durationMinutes: 45,
    type: "live",
    thumbnailUrl: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=300&h=168&fit=crop"
  },
  {
    id: "sess-3",
    title: "Evening Meditation",
    programTitle: "30-Day Mind-Body Reset",
    creatorName: "Sofia Reyes",
    creatorAvatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop",
    scheduledAt: "Tomorrow at 9:00 PM",
    durationMinutes: 20,
    type: "recorded",
    thumbnailUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&h=168&fit=crop"
  },
  {
    id: "sess-4",
    title: "Q&A Community Call",
    programTitle: "Flow & Fire 8-Week Program",
    creatorName: "Maya Lin",
    creatorAvatar: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=100&h=100&fit=crop",
    scheduledAt: "Wednesday at 6:00 PM",
    durationMinutes: 60,
    type: "group",
    thumbnailUrl: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=300&h=168&fit=crop"
  },
  {
    id: "sess-5",
    title: "Lower Body Power Day",
    programTitle: "Power Builder 12-Week System",
    creatorName: "Marcus Thompson",
    creatorAvatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop",
    scheduledAt: "Thursday at 7:00 AM",
    durationMinutes: 60,
    type: "recorded",
    thumbnailUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&h=168&fit=crop"
  },
  {
    id: "sess-6",
    title: "HIIT Circuit Blast",
    programTitle: "Flow & Fire 8-Week Program",
    creatorName: "Maya Lin",
    creatorAvatar: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=100&h=100&fit=crop",
    scheduledAt: "Friday at 6:00 AM",
    durationMinutes: 40,
    type: "recorded",
    thumbnailUrl: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=300&h=168&fit=crop"
  },
  {
    id: "sess-7",
    title: "Restorative Yin Yoga",
    programTitle: "30-Day Mind-Body Reset",
    creatorName: "Sofia Reyes",
    creatorAvatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop",
    scheduledAt: "Saturday at 10:00 AM",
    durationMinutes: 45,
    type: "live",
    thumbnailUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&h=168&fit=crop"
  },
  {
    id: "sess-8",
    title: "Active Recovery + Mobility",
    programTitle: "Power Builder 12-Week System",
    creatorName: "Marcus Thompson",
    creatorAvatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop",
    scheduledAt: "Sunday at 8:00 AM",
    durationMinutes: 30,
    type: "recorded",
    thumbnailUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&h=168&fit=crop"
  }
];
const MOCK_ACTIVITY = [
  {
    id: "act-1",
    type: "session_complete",
    title: "Session Complete",
    description: "Finished Upper Body Strength Session • Power Builder Week 3",
    timestamp: "2 hours ago",
    xp: 150
  },
  {
    id: "act-2",
    type: "streak",
    title: "8-Day Streak!",
    description: "You're on fire — 8 consecutive days of training",
    timestamp: "Today",
    xp: 100
  },
  {
    id: "act-3",
    type: "session_complete",
    title: "Session Complete",
    description: "Completed Morning Flow + Breathwork • Flow & Fire Day 28",
    timestamp: "Yesterday",
    xp: 120
  },
  {
    id: "act-4",
    type: "achievement",
    title: "Achievement Unlocked",
    description: "First Month: Completed 30 consecutive days",
    timestamp: "2 days ago",
    xp: 500
  },
  {
    id: "act-5",
    type: "session_complete",
    title: "Session Complete",
    description: "Finished Evening Meditation • 30-Day Reset Day 27",
    timestamp: "2 days ago",
    xp: 80
  },
  {
    id: "act-6",
    type: "enrollment",
    title: "New Enrollment",
    description: "Started 30-Day Mind-Body Reset with Sofia Reyes",
    timestamp: "3 days ago",
    xp: 50
  },
  {
    id: "act-7",
    type: "review",
    title: "Review Posted",
    description: "You reviewed Flow & Fire 8-Week Program — ⭐⭐⭐⭐⭐",
    timestamp: "4 days ago",
    xp: 75
  },
  {
    id: "act-8",
    type: "session_complete",
    title: "Session Complete",
    description: "Deadlift session PR: 225lbs × 5 reps • Power Builder Week 2",
    timestamp: "5 days ago",
    xp: 200
  }
];
const MOCK_DASHBOARD_STATS = {
  totalSessions: 72,
  currentStreak: 8,
  longestStreak: 21,
  totalHours: 58,
  programsEnrolled: 3,
  programsCompleted: 1,
  weeklyGoalPercent: 75,
  xpTotal: 4280
};
function getCreatorById(id) {
  return MOCK_CREATORS.find((c) => c.id === id);
}
function getProgramsByCreator(creatorId) {
  return MOCK_PROGRAMS.filter((p) => p.creatorId === creatorId);
}
function getProgramById(id) {
  return MOCK_PROGRAMS.find((p) => p.id === id);
}
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "span";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "badge",
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}
export {
  BookOpen as B,
  Clock as C,
  MOCK_PROGRAMS as M,
  MOCK_TESTIMONIALS as a,
  MOCK_CREATORS as b,
  Button as c,
  getProgramsByCreator as d,
  MOCK_REVIEWS as e,
  Badge as f,
  getCreatorById as g,
  getProgramById as h,
  MOCK_UPCOMING_SESSIONS as i,
  MOCK_DASHBOARD_STATS as j,
  MOCK_USER_PROGRESS as k,
  MOCK_ACTIVITY as l,
  composeRefs as m,
  createSlot as n,
  useComposedRefs as u
};
