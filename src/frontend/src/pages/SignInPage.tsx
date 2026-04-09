import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Loader2, ShieldCheck, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ORBS = [
  {
    className:
      "absolute -top-[12%] left-1/2 -translate-x-1/2 w-[800px] h-[500px]",
    color: "oklch(0.54 0.25 311)",
    opacity: 0.13,
    animDuration: "18s",
    animDelay: "0s",
  },
  {
    className: "absolute bottom-[-8%] right-[-10%] w-[550px] h-[420px]",
    color: "oklch(0.75 0.24 210)",
    opacity: 0.1,
    animDuration: "22s",
    animDelay: "-6s",
  },
  {
    className: "absolute top-1/3 left-[-8%] w-[380px] h-[280px]",
    color: "oklch(0.64 0.24 25)",
    opacity: 0.08,
    animDuration: "26s",
    animDelay: "-12s",
  },
];

export default function SignInPage() {
  const navigate = useNavigate();
  const { identity, login, isLoggingIn, isLoginError, loginError } =
    useInternetIdentity();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passFocused, setPassFocused] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (identity) navigate({ to: "/dashboard" });
  }, [identity, navigate]);

  const inputStyle = (focused: boolean) => ({
    background: "oklch(0.08 0 0)",
    border: `1px solid ${focused ? "oklch(0.69 0.28 311)" : "oklch(0.22 0 0)"}`,
    color: "#ffffff",
    boxShadow: focused ? "0 0 0 3px oklch(0.54 0.25 311 / 0.18)" : "none",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  });

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden"
      style={{ background: "oklch(0.06 0 0)" }}
      data-ocid="signin-page"
    >
      {/* Animated ambient orbs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {ORBS.map((orb) => (
          <div
            key={orb.animDuration + orb.animDelay}
            className={`${orb.className} rounded-full`}
            style={{
              background: `radial-gradient(ellipse, ${orb.color} 0%, transparent 70%)`,
              animation: `float-orb-${orb.animDuration > "20s" ? "b" : "a"} ${orb.animDuration} ease-in-out infinite`,
              animationDelay: orb.animDelay,
            }}
          />
        ))}
        {/* Grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.025,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
      </div>

      <style>{`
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
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        className="relative z-10 w-full max-w-[420px] mx-4"
      >
        {/* Card */}
        <div
          className="rounded-2xl p-8 md:p-10"
          style={{
            background: "oklch(0.09 0.004 260 / 0.92)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid oklch(0.54 0.25 311 / 0.28)",
            boxShadow:
              "0 0 60px oklch(0.54 0.25 311 / 0.14), 0 32px 64px rgba(0,0,0,0.75)",
          }}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="flex items-center justify-center gap-2 mb-8"
          >
            <Zap
              className="w-6 h-6"
              style={{ color: "oklch(0.69 0.28 311)" }}
              fill="currentColor"
            />
            <span
              className="font-display text-2xl font-bold tracking-tight"
              style={{ color: "oklch(0.69 0.28 311)" }}
            >
              CreatorFit
            </span>
          </motion.div>

          {/* Headline */}
          <div className="text-center mb-7">
            <h1 className="font-display text-3xl md:text-[2.1rem] font-bold tracking-tight mb-2 text-foreground">
              Welcome back
            </h1>
            <p className="font-body text-sm leading-relaxed text-muted-foreground">
              Sign in to continue your transformation journey
            </p>
          </div>

          {/* Error */}
          {isLoginError && loginError && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 px-4 py-3 rounded-xl text-sm font-body"
              style={{
                background: "oklch(0.65 0.19 22 / 0.12)",
                border: "1px solid oklch(0.65 0.19 22 / 0.4)",
                color: "oklch(0.78 0.16 22)",
              }}
              role="alert"
            >
              {loginError.message || "Authentication failed. Please try again."}
            </motion.div>
          )}

          {/* II Button */}
          <button
            type="button"
            onClick={login}
            disabled={isLoggingIn}
            data-ocid="signin-ii-button"
            className="w-full flex items-center justify-center gap-3 py-3.5 px-6 rounded-xl font-display font-bold text-[15px] tracking-wide disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.5 0.27 311) 0%, oklch(0.43 0.26 290) 50%, oklch(0.48 0.25 270) 100%)",
              color: "#ffffff",
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: isLoggingIn
                ? "none"
                : "0 0 32px oklch(0.54 0.25 311 / 0.45), inset 0 1px 0 rgba(255,255,255,0.12)",
            }}
          >
            {isLoggingIn ? (
              <Loader2 className="w-5 h-5 animate-spin shrink-0" />
            ) : (
              <ShieldCheck className="w-5 h-5 shrink-0" />
            )}
            <span>
              {isLoggingIn
                ? "Authenticating…"
                : "Continue with Internet Identity"}
            </span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div
              className="flex-1 h-px"
              style={{ background: "oklch(0.22 0 0)" }}
            />
            <span
              className="text-xs font-body"
              style={{ color: "oklch(0.38 0 0)" }}
            >
              or continue with email
            </span>
            <div
              className="flex-1 h-px"
              style={{ background: "oklch(0.22 0 0)" }}
            />
          </div>

          {/* Email field */}
          <div className="flex flex-col gap-1.5 mb-3">
            <label
              htmlFor="signin-email"
              className="font-body text-xs font-medium"
              style={{ color: "oklch(0.65 0 0)" }}
            >
              Email address
            </label>
            <input
              ref={emailRef}
              id="signin-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              data-ocid="signin-email-input"
              className="w-full rounded-xl px-4 py-3 font-body text-sm placeholder-[oklch(0.35_0_0)]"
              style={inputStyle(emailFocused)}
            />
          </div>

          {/* Password field */}
          <div className="flex flex-col gap-1.5 mb-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="signin-password"
                className="font-body text-xs font-medium"
                style={{ color: "oklch(0.65 0 0)" }}
              >
                Password
              </label>
              <button
                type="button"
                data-ocid="signin-forgot-password"
                className="font-body text-xs transition-fast hover:opacity-80 focus-visible:outline-none focus-visible:underline"
                style={{ color: "oklch(0.69 0.28 311)" }}
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <input
                id="signin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setPassFocused(true)}
                onBlur={() => setPassFocused(false)}
                data-ocid="signin-password-input"
                className="w-full rounded-xl px-4 py-3 font-body text-sm placeholder-[oklch(0.35_0_0)] pr-11"
                style={inputStyle(passFocused)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded transition-fast hover:opacity-70 focus-visible:outline-none"
                style={{ color: "oklch(0.45 0 0)" }}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Sign In Button */}
          <button
            type="button"
            data-ocid="signin-submit-button"
            className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-display font-bold text-[15px] tracking-wide mt-4 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            style={{
              background: "oklch(0.69 0.28 311)",
              color: "#ffffff",
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow:
                "0 0 24px oklch(0.54 0.25 311 / 0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            Sign In
          </button>

          {/* Sign Up Link */}
          <p
            className="text-center font-body text-sm mt-5"
            style={{ color: "oklch(0.5 0 0)" }}
          >
            Don't have an account?{" "}
            <a
              href="/signup"
              data-ocid="signin-to-signup-link"
              className="font-semibold transition-fast hover:opacity-80 focus-visible:outline-none focus-visible:underline"
              style={{ color: "oklch(0.69 0.28 311)" }}
              onClick={(e) => {
                e.preventDefault();
                navigate({ to: "/signup" });
              }}
            >
              Sign up
            </a>
          </p>

          {/* Legal */}
          <p
            className="text-center font-body text-xs mt-5 leading-relaxed"
            style={{ color: "oklch(0.35 0 0)" }}
          >
            By signing in, you agree to our{" "}
            <span
              className="underline underline-offset-2 cursor-pointer transition-fast hover:opacity-70"
              style={{ color: "oklch(0.42 0 0)" }}
            >
              Terms of Service
            </span>{" "}
            and{" "}
            <span
              className="underline underline-offset-2 cursor-pointer transition-fast hover:opacity-70"
              style={{ color: "oklch(0.42 0 0)" }}
            >
              Privacy Policy
            </span>
          </p>
        </div>

        {/* Tagline */}
        <p
          className="text-center mt-5 font-body text-xs tracking-[0.2em] uppercase"
          style={{ color: "oklch(0.28 0 0)" }}
        >
          Train · Transform · Thrive
        </p>
      </motion.div>
    </div>
  );
}
