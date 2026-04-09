import { i as useNavigate, k as useInternetIdentity, r as reactExports, j as jsxRuntimeExports, Z as Zap } from "./index-DQmeq7ES.js";
import { m as motion } from "./proxy-TrVXSYiJ.js";
import { L as LoaderCircle, S as ShieldCheck, E as EyeOff, a as Eye } from "./shield-check-B1TDXVE2.js";
const ORBS = [
  {
    className: "absolute -top-[12%] left-1/2 -translate-x-1/2 w-[800px] h-[500px]",
    color: "oklch(0.54 0.25 311)",
    opacity: 0.13,
    animDuration: "18s",
    animDelay: "0s"
  },
  {
    className: "absolute bottom-[-8%] right-[-10%] w-[550px] h-[420px]",
    color: "oklch(0.75 0.24 210)",
    opacity: 0.1,
    animDuration: "22s",
    animDelay: "-6s"
  },
  {
    className: "absolute top-1/3 left-[-8%] w-[380px] h-[280px]",
    color: "oklch(0.64 0.24 25)",
    opacity: 0.08,
    animDuration: "26s",
    animDelay: "-12s"
  }
];
function SignInPage() {
  const navigate = useNavigate();
  const { identity, login, isLoggingIn, isLoginError, loginError } = useInternetIdentity();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [emailFocused, setEmailFocused] = reactExports.useState(false);
  const [passFocused, setPassFocused] = reactExports.useState(false);
  const emailRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (identity) navigate({ to: "/dashboard" });
  }, [identity, navigate]);
  const inputStyle = (focused) => ({
    background: "oklch(0.08 0 0)",
    border: `1px solid ${focused ? "oklch(0.69 0.28 311)" : "oklch(0.22 0 0)"}`,
    color: "#ffffff",
    boxShadow: focused ? "0 0 0 3px oklch(0.54 0.25 311 / 0.18)" : "none",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen w-full flex items-center justify-center relative overflow-hidden",
      style: { background: "oklch(0.06 0 0)" },
      "data-ocid": "signin-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", "aria-hidden": "true", children: [
          ORBS.map((orb) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `${orb.className} rounded-full`,
              style: {
                background: `radial-gradient(ellipse, ${orb.color} 0%, transparent 70%)`,
                animation: `float-orb-${orb.animDuration > "20s" ? "b" : "a"} ${orb.animDuration} ease-in-out infinite`,
                animationDelay: orb.animDelay
              }
            },
            orb.animDuration + orb.animDelay
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0",
              style: {
                opacity: 0.025,
                backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
                backgroundSize: "44px 44px"
              }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes float-orb-a {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(20px, -15px) scale(1.04); }
          66% { transform: translate(-15px, 10px) scale(0.97); }
        }
        @keyframes float-orb-b {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-18px, 12px) scale(1.03); }
          66% { transform: translate(12px, -18px) scale(0.96); }
        }
      ` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 32 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
            className: "relative z-10 w-full max-w-[420px] mx-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-2xl p-8 md:p-10",
                  style: {
                    background: "oklch(0.09 0.004 260 / 0.92)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    border: "1px solid oklch(0.54 0.25 311 / 0.28)",
                    boxShadow: "0 0 60px oklch(0.54 0.25 311 / 0.14), 0 32px 64px rgba(0,0,0,0.75)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { opacity: 0, scale: 0.85 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { delay: 0.1, duration: 0.4 },
                        className: "flex items-center justify-center gap-2 mb-8",
                        children: [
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
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-7", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl md:text-[2.1rem] font-bold tracking-tight mb-2 text-foreground", children: "Welcome back" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm leading-relaxed text-muted-foreground", children: "Sign in to continue your transformation journey" })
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
                        "data-ocid": "signin-ii-button",
                        className: "w-full flex items-center justify-center gap-3 py-3.5 px-6 rounded-xl font-display font-bold text-[15px] tracking-wide disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60",
                        style: {
                          background: "linear-gradient(135deg, oklch(0.5 0.27 311) 0%, oklch(0.43 0.26 290) 50%, oklch(0.48 0.25 270) 100%)",
                          color: "#ffffff",
                          transition: "transform 0.2s, box-shadow 0.2s",
                          boxShadow: isLoggingIn ? "none" : "0 0 32px oklch(0.54 0.25 311 / 0.45), inset 0 1px 0 rgba(255,255,255,0.12)"
                        },
                        children: [
                          isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 shrink-0" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: isLoggingIn ? "Authenticating…" : "Continue with Internet Identity" })
                        ]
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
                          children: "or continue with email"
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
                          htmlFor: "signin-email",
                          className: "font-body text-xs font-medium",
                          style: { color: "oklch(0.65 0 0)" },
                          children: "Email address"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          ref: emailRef,
                          id: "signin-email",
                          type: "email",
                          autoComplete: "email",
                          placeholder: "you@example.com",
                          value: email,
                          onChange: (e) => setEmail(e.target.value),
                          onFocus: () => setEmailFocused(true),
                          onBlur: () => setEmailFocused(false),
                          "data-ocid": "signin-email-input",
                          className: "w-full rounded-xl px-4 py-3 font-body text-sm placeholder-[oklch(0.35_0_0)]",
                          style: inputStyle(emailFocused)
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 mb-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "label",
                          {
                            htmlFor: "signin-password",
                            className: "font-body text-xs font-medium",
                            style: { color: "oklch(0.65 0 0)" },
                            children: "Password"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            "data-ocid": "signin-forgot-password",
                            className: "font-body text-xs transition-fast hover:opacity-80 focus-visible:outline-none focus-visible:underline",
                            style: { color: "oklch(0.69 0.28 311)" },
                            children: "Forgot password?"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            id: "signin-password",
                            type: showPassword ? "text" : "password",
                            autoComplete: "current-password",
                            placeholder: "••••••••",
                            value: password,
                            onChange: (e) => setPassword(e.target.value),
                            onFocus: () => setPassFocused(true),
                            onBlur: () => setPassFocused(false),
                            "data-ocid": "signin-password-input",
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
                        "data-ocid": "signin-submit-button",
                        className: "w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-display font-bold text-[15px] tracking-wide mt-4 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60",
                        style: {
                          background: "oklch(0.69 0.28 311)",
                          color: "#ffffff",
                          transition: "transform 0.2s, box-shadow 0.2s",
                          boxShadow: "0 0 24px oklch(0.54 0.25 311 / 0.35), inset 0 1px 0 rgba(255,255,255,0.1)"
                        },
                        children: "Sign In"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "text-center font-body text-sm mt-5",
                        style: { color: "oklch(0.5 0 0)" },
                        children: [
                          "Don't have an account?",
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "a",
                            {
                              href: "/signup",
                              "data-ocid": "signin-to-signup-link",
                              className: "font-semibold transition-fast hover:opacity-80 focus-visible:outline-none focus-visible:underline",
                              style: { color: "oklch(0.69 0.28 311)" },
                              onClick: (e) => {
                                e.preventDefault();
                                navigate({ to: "/signup" });
                              },
                              children: "Sign up"
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "text-center font-body text-xs mt-5 leading-relaxed",
                        style: { color: "oklch(0.35 0 0)" },
                        children: [
                          "By signing in, you agree to our",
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
      ]
    }
  );
}
export {
  SignInPage as default
};
