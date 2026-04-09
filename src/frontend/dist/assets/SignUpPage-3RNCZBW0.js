import { i as useNavigate, k as useInternetIdentity, r as reactExports, j as jsxRuntimeExports, Z as Zap } from "./index-DQmeq7ES.js";
import { m as motion } from "./proxy-TrVXSYiJ.js";
import { C as CircleCheck } from "./circle-check-RwCzT6sD.js";
import { S as Star, U as Users } from "./users--m6yNp4H.js";
import { L as LoaderCircle, S as ShieldCheck, E as EyeOff, a as Eye } from "./shield-check-B1TDXVE2.js";
const MEMBER_AVATARS = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=32&h=32&fit=crop&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&q=80",
  "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=32&h=32&fit=crop&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=32&h=32&fit=crop&q=80"
];
const VALUE_PROPS = [
  "Access 10,000+ expert-led workouts instantly",
  "Train with world-class coaches & creators",
  "Personalized programs tailored to your goals",
  "Track progress with detailed analytics",
  "Cancel anytime — no hidden fees, ever"
];
const CREATOR_THUMBNAILS = [
  {
    name: "Alex Rivera",
    specialty: "HIIT & Strength",
    rating: 4.9,
    students: "142K",
    avatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=80&h=80&fit=crop&q=80",
    accent: "oklch(0.54 0.25 311)"
  },
  {
    name: "Maya Chen",
    specialty: "Yoga & Mindfulness",
    rating: 4.8,
    students: "98K",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&q=80",
    accent: "oklch(0.75 0.24 210)"
  },
  {
    name: "Jordan Walsh",
    specialty: "Nutrition Coach",
    rating: 4.9,
    students: "76K",
    avatar: "https://images.unsplash.com/photo-1567446537708-ac4aa75c9c28?w=80&h=80&fit=crop&q=80",
    accent: "oklch(0.64 0.24 25)"
  }
];
function SignUpPage() {
  const navigate = useNavigate();
  const { identity, login, isLoggingIn, isLoginError, loginError } = useInternetIdentity();
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [nameFocused, setNameFocused] = reactExports.useState(false);
  const [emailFocused, setEmailFocused] = reactExports.useState(false);
  const [passFocused, setPassFocused] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (identity) navigate({ to: "/dashboard" });
  }, [identity, navigate]);
  const inputStyle = (focused) => ({
    background: "oklch(0.08 0 0)",
    border: `1px solid ${focused ? "oklch(0.75 0.24 210)" : "oklch(0.22 0 0)"}`,
    color: "#ffffff",
    boxShadow: focused ? "0 0 0 3px oklch(0.72 0.22 210 / 0.18)" : "none",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen w-full flex items-center justify-center relative overflow-hidden",
      style: { background: "oklch(0.06 0 0)" },
      "data-ocid": "signup-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -top-[5%] right-[-8%] w-[700px] h-[480px] rounded-full",
              style: {
                opacity: 0.11,
                background: "radial-gradient(ellipse, oklch(0.75 0.24 210) 0%, transparent 70%)",
                animation: "float-orb-a 20s ease-in-out infinite"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-[-10%] left-[-5%] w-[600px] h-[450px] rounded-full",
              style: {
                opacity: 0.12,
                background: "radial-gradient(ellipse, oklch(0.54 0.25 311) 0%, transparent 70%)",
                animation: "float-orb-b 25s ease-in-out infinite",
                animationDelay: "-8s"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-2/3 right-1/4 w-[350px] h-[260px] rounded-full",
              style: {
                opacity: 0.08,
                background: "radial-gradient(ellipse, oklch(0.64 0.24 25) 0%, transparent 70%)",
                animation: "float-orb-a 30s ease-in-out infinite",
                animationDelay: "-15s"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0",
              style: {
                opacity: 0.022,
                backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
                backgroundSize: "44px 44px"
              }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes float-orb-a {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(18px, -14px) scale(1.04); }
          66% { transform: translate(-14px, 10px) scale(0.97); }
        }
        @keyframes float-orb-b {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-16px, 12px) scale(1.03); }
          66% { transform: translate(12px, -16px) scale(0.96); }
        }
      ` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 w-full max-w-5xl mx-4 flex flex-col lg:flex-row gap-6 items-stretch py-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -32 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
              className: "hidden lg:flex flex-col justify-center lg:w-[46%] shrink-0 pr-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-8", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Zap,
                    {
                      className: "w-6 h-6",
                      style: { color: "oklch(0.69 0.28 311)" },
                      fill: "currentColor"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-display text-2xl font-bold tracking-tight",
                      style: { color: "oklch(0.69 0.28 311)" },
                      children: "CreatorFit"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-bold leading-tight mb-3 text-foreground", children: "The #1 platform for creator-led fitness" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-body text-base mb-7",
                    style: { color: "oklch(0.58 0 0)" },
                    children: "Join millions of people achieving their goals with world-class coaches."
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-3 mb-8", children: VALUE_PROPS.map((prop, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.li,
                  {
                    initial: { opacity: 0, x: -16 },
                    animate: { opacity: 1, x: 0 },
                    transition: { delay: 0.18 + i * 0.07, duration: 0.4 },
                    className: "flex items-start gap-3",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        CircleCheck,
                        {
                          className: "w-5 h-5 shrink-0 mt-0.5",
                          style: { color: "oklch(0.78 0.26 210)" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "font-body text-sm",
                          style: { color: "oklch(0.82 0 0)" },
                          children: prop
                        }
                      )
                    ]
                  },
                  prop
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-2xl p-5 mb-6",
                    style: {
                      background: "oklch(0.09 0.004 260 / 0.7)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid oklch(0.22 0 0)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "font-body text-xs font-semibold uppercase tracking-wider mb-4",
                          style: { color: "oklch(0.45 0 0)" },
                          children: "Featured creators"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: CREATOR_THUMBNAILS.map((creator, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        motion.div,
                        {
                          initial: { opacity: 0, y: 8 },
                          animate: { opacity: 1, y: 0 },
                          transition: { delay: 0.55 + i * 0.08, duration: 0.35 },
                          className: "flex items-center gap-3",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "img",
                              {
                                src: creator.avatar,
                                alt: creator.name,
                                className: "w-10 h-10 rounded-full object-cover shrink-0",
                                style: { border: `2px solid ${creator.accent}` }
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm font-semibold text-foreground truncate", children: creator.name }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "p",
                                {
                                  className: "font-body text-xs truncate",
                                  style: { color: "oklch(0.5 0 0)" },
                                  children: creator.specialty
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-0.5 shrink-0", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Star,
                                  {
                                    className: "w-3 h-3",
                                    style: { color: "oklch(0.8 0.2 80)" },
                                    fill: "currentColor"
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "span",
                                  {
                                    className: "font-body text-xs font-semibold",
                                    style: { color: "oklch(0.75 0 0)" },
                                    children: creator.rating
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "span",
                                {
                                  className: "font-body text-xs",
                                  style: { color: "oklch(0.45 0 0)" },
                                  children: [
                                    creator.students,
                                    " students"
                                  ]
                                }
                              )
                            ] })
                          ]
                        },
                        creator.name
                      )) })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex -space-x-2", children: MEMBER_AVATARS.map((src) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src,
                      alt: "Member",
                      className: "w-8 h-8 rounded-full object-cover",
                      style: { border: "2px solid oklch(0.09 0 0)" }
                    },
                    src
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 mb-0.5", children: ["s1", "s2", "s3", "s4", "s5"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Star,
                      {
                        className: "w-3 h-3",
                        style: { color: "oklch(0.8 0.2 80)" },
                        fill: "currentColor"
                      },
                      k
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "font-body text-xs",
                        style: { color: "oklch(0.55 0 0)" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "font-semibold",
                              style: { color: "oklch(0.85 0 0)" },
                              children: "1M+ students"
                            }
                          ),
                          " ",
                          "already training"
                        ]
                      }
                    )
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: 32 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
              className: "flex-1 min-w-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-body text-xs font-semibold",
                    style: {
                      background: "oklch(0.78 0.26 210 / 0.12)",
                      border: "1px solid oklch(0.78 0.26 210 / 0.35)",
                      color: "oklch(0.82 0.22 210)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5 shrink-0" }),
                      "7 days free, then $29/month — cancel anytime"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-2xl p-7 md:p-9",
                    style: {
                      background: "oklch(0.09 0.004 260 / 0.92)",
                      backdropFilter: "blur(24px)",
                      WebkitBackdropFilter: "blur(24px)",
                      border: "1px solid oklch(0.75 0.24 210 / 0.22)",
                      boxShadow: "0 0 60px oklch(0.75 0.24 210 / 0.10), 0 32px 64px rgba(0,0,0,0.75)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mb-6 lg:hidden", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Zap,
                          {
                            className: "w-6 h-6",
                            style: { color: "oklch(0.69 0.28 311)" },
                            fill: "currentColor"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "font-display text-2xl font-bold tracking-tight",
                            style: { color: "oklch(0.69 0.28 311)" },
                            children: "CreatorFit"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-6", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl md:text-[2.1rem] font-bold tracking-tight mb-1.5 text-foreground", children: "Start your journey" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground", children: "Create your free account and unlock everything" })
                      ] }),
                      isLoginError && loginError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          initial: { opacity: 0, y: -8 },
                          animate: { opacity: 1, y: 0 },
                          className: "mb-5 px-4 py-3 rounded-xl text-sm font-body",
                          style: {
                            background: "oklch(0.65 0.19 22 / 0.12)",
                            border: "1px solid oklch(0.65 0.19 22 / 0.4)",
                            color: "oklch(0.78 0.16 22)"
                          },
                          role: "alert",
                          children: loginError.message || "Authentication failed. Please try again."
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: login,
                          disabled: isLoggingIn,
                          "data-ocid": "signup-ii-button",
                          className: "w-full flex items-center justify-center gap-3 py-3.5 px-6 rounded-xl font-display font-bold text-[15px] tracking-wide disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60",
                          style: {
                            background: "linear-gradient(135deg, oklch(0.5 0.27 311) 0%, oklch(0.59 0.24 25) 100%)",
                            color: "#ffffff",
                            transition: "transform 0.2s, box-shadow 0.2s",
                            boxShadow: isLoggingIn ? "none" : "0 0 32px oklch(0.54 0.25 311 / 0.35), 0 0 24px oklch(0.59 0.24 25 / 0.2), inset 0 1px 0 rgba(255,255,255,0.1)"
                          },
                          children: [
                            isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 shrink-0" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: isLoggingIn ? "Creating Account…" : "Sign Up with Internet Identity" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-center font-body text-xs mt-2.5",
                          style: { color: "oklch(0.38 0 0)" },
                          children: "No credit card required · Cancel anytime"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 my-5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "flex-1 h-px",
                            style: { background: "oklch(0.22 0 0)" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-xs font-body",
                            style: { color: "oklch(0.38 0 0)" },
                            children: "or"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "flex-1 h-px",
                            style: { background: "oklch(0.22 0 0)" }
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 mb-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "label",
                          {
                            htmlFor: "signup-name",
                            className: "font-body text-xs font-medium",
                            style: { color: "oklch(0.65 0 0)" },
                            children: "Full name"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            id: "signup-name",
                            type: "text",
                            autoComplete: "name",
                            placeholder: "Jane Smith",
                            value: name,
                            onChange: (e) => setName(e.target.value),
                            onFocus: () => setNameFocused(true),
                            onBlur: () => setNameFocused(false),
                            "data-ocid": "signup-name-input",
                            className: "w-full rounded-xl px-4 py-3 font-body text-sm placeholder-[oklch(0.35_0_0)]",
                            style: inputStyle(nameFocused)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 mb-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "label",
                          {
                            htmlFor: "signup-email",
                            className: "font-body text-xs font-medium",
                            style: { color: "oklch(0.65 0 0)" },
                            children: "Email address"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            id: "signup-email",
                            type: "email",
                            autoComplete: "email",
                            placeholder: "you@example.com",
                            value: email,
                            onChange: (e) => setEmail(e.target.value),
                            onFocus: () => setEmailFocused(true),
                            onBlur: () => setEmailFocused(false),
                            "data-ocid": "signup-email-input",
                            className: "w-full rounded-xl px-4 py-3 font-body text-sm placeholder-[oklch(0.35_0_0)]",
                            style: inputStyle(emailFocused)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 mb-5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "label",
                          {
                            htmlFor: "signup-password",
                            className: "font-body text-xs font-medium",
                            style: { color: "oklch(0.65 0 0)" },
                            children: "Password"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "input",
                            {
                              id: "signup-password",
                              type: showPassword ? "text" : "password",
                              autoComplete: "new-password",
                              placeholder: "Create a strong password",
                              value: password,
                              onChange: (e) => setPassword(e.target.value),
                              onFocus: () => setPassFocused(true),
                              onBlur: () => setPassFocused(false),
                              "data-ocid": "signup-password-input",
                              className: "w-full rounded-xl px-4 py-3 font-body text-sm placeholder-[oklch(0.35_0_0)] pr-11",
                              style: inputStyle(passFocused)
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => setShowPassword(!showPassword),
                              "aria-label": showPassword ? "Hide password" : "Show password",
                              className: "absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded transition-fast hover:opacity-70 focus-visible:outline-none",
                              style: { color: "oklch(0.45 0 0)" },
                              children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "signup-submit-button",
                          className: "w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-display font-bold text-[15px] tracking-wide hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
                          style: {
                            background: "linear-gradient(135deg, oklch(0.65 0.27 210) 0%, oklch(0.55 0.27 270) 50%, oklch(0.5 0.27 311) 100%)",
                            color: "#ffffff",
                            transition: "transform 0.2s, box-shadow 0.2s",
                            boxShadow: "0 0 32px oklch(0.72 0.22 210 / 0.35), inset 0 1px 0 rgba(255,255,255,0.12)"
                          },
                          children: "Start Free Trial"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "text-center font-body text-sm mt-5",
                          style: { color: "oklch(0.5 0 0)" },
                          children: [
                            "Already have an account?",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "a",
                              {
                                href: "/signin",
                                "data-ocid": "signup-to-signin-link",
                                className: "font-semibold transition-fast hover:opacity-80 focus-visible:outline-none focus-visible:underline",
                                style: { color: "oklch(0.69 0.28 311)" },
                                onClick: (e) => {
                                  e.preventDefault();
                                  navigate({ to: "/signin" });
                                },
                                children: "Sign In"
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "text-center font-body text-xs mt-4 leading-relaxed",
                          style: { color: "oklch(0.35 0 0)" },
                          children: [
                            "By signing up, you agree to our",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "underline underline-offset-2 cursor-pointer transition-fast hover:opacity-70",
                                style: { color: "oklch(0.42 0 0)" },
                                children: "Terms of Service"
                              }
                            ),
                            " ",
                            "and",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "underline underline-offset-2 cursor-pointer transition-fast hover:opacity-70",
                                style: { color: "oklch(0.42 0 0)" },
                                children: "Privacy Policy"
                              }
                            )
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden mt-6 flex flex-col gap-2.5", children: VALUE_PROPS.slice(0, 3).map((prop, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, x: -12 },
                    animate: { opacity: 1, x: 0 },
                    transition: { delay: 0.4 + i * 0.07, duration: 0.35 },
                    className: "flex items-center gap-2.5",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        CircleCheck,
                        {
                          className: "w-4 h-4 shrink-0",
                          style: { color: "oklch(0.78 0.26 210)" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "font-body text-xs",
                          style: { color: "oklch(0.65 0 0)" },
                          children: prop
                        }
                      )
                    ]
                  },
                  prop
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-center mt-5 font-body text-xs tracking-[0.2em] uppercase",
                    style: { color: "oklch(0.28 0 0)" },
                    children: "Train · Transform · Thrive"
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  SignUpPage as default
};
