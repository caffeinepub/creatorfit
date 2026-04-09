import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Youtube, Zap } from "lucide-react";
import { useState } from "react";
import { SiTiktok } from "react-icons/si";
import { toast } from "sonner";

const quickLinks = [
  { label: "Explore Programs", href: "/explore" },
  { label: "Find Creators", href: "/explore" },
  { label: "Featured Content", href: "/explore" },
  { label: "My Dashboard", href: "/dashboard" },
];

const categories = [
  { label: "Strength Training", href: "/explore" },
  { label: "Yoga & Mindfulness", href: "/explore" },
  { label: "HIIT & Cardio", href: "/explore" },
  { label: "Nutrition Plans", href: "/explore" },
  { label: "Mobility & Recovery", href: "/explore" },
  { label: "Running Coaching", href: "/explore" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/" },
  { label: "Terms of Service", href: "/" },
  { label: "Cookie Policy", href: "/" },
];

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Twitter, label: "X / Twitter", href: "#" },
  { icon: SiTiktok, label: "TikTok", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  function handleNewsletterSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("You're on the list!", {
      description:
        "Expect fire content, exclusive deals, and creator updates. 🔥",
    });
    setEmail("");
  }

  return (
    <footer className="bg-card border-t border-border" data-ocid="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main grid — 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1 — Brand + social */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 mb-5 group"
            >
              <div className="w-8 h-8 rounded-lg gradient-accent-purple flex items-center justify-center group-hover:scale-110 transition-smooth">
                <Zap className="w-4 h-4 text-white" fill="currentColor" />
              </div>
              <span className="font-display font-bold text-lg text-foreground">
                Creator<span className="text-gradient-primary">Fit</span>
              </span>
            </Link>

            <p className="text-muted-foreground text-sm font-body leading-relaxed mb-6 max-w-xs">
              The platform where elite creators build their brands and athletes
              transform their lives. Train with the best.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-primary/15 hover:text-primary transition-all duration-200"
                  data-ocid={`social-${label.toLowerCase().replace(/[\s/]+/g, "-")}`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h4 className="font-display font-bold text-foreground text-xs uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground hover:text-primary transition-colors duration-200 font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Categories */}
          <div>
            <h4 className="font-display font-bold text-foreground text-xs uppercase tracking-widest mb-5">
              Categories
            </h4>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat.label}>
                  <Link
                    to={cat.href}
                    className="text-sm text-muted-foreground hover:text-foreground hover:text-primary transition-colors duration-200 font-body"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Newsletter */}
          <div>
            <h4 className="font-display font-bold text-foreground text-xs uppercase tracking-widest mb-5">
              Stay in the Loop
            </h4>
            <p className="text-sm text-muted-foreground font-body mb-4 leading-relaxed">
              Get weekly creator spotlights, new programs, and exclusive
              subscriber-only deals.
            </p>
            <form
              className="flex flex-col gap-2.5"
              data-ocid="footer-newsletter"
              onSubmit={handleNewsletterSubmit}
            >
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-muted/50 border-border text-sm h-10"
                aria-label="Email for newsletter"
                data-ocid="footer-newsletter-input"
              />
              <button
                type="submit"
                className="w-full font-display font-bold text-sm text-white py-2.5 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-glow-primary"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.69 0.28 311), oklch(0.65 0.27 25))",
                }}
                data-ocid="footer-newsletter-submit"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground font-body">
            &copy; {new Date().getFullYear()} CreatorFit. All rights reserved.
          </p>

          {/* Legal links */}
          <div className="flex items-center gap-5">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 font-body"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <p className="text-xs text-muted-foreground font-body">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
