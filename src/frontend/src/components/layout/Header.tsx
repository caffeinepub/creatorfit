import { Link } from "@tanstack/react-router";
import { Bell, Menu, Search, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Explore", href: "/explore" },
  { label: "Dashboard", href: "/dashboard" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-card/90 backdrop-blur-xl border-b border-border shadow-elevated"
          : "bg-transparent border-b border-white/5"
      }`}
      data-ocid="site-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group shrink-0"
            data-ocid="header-logo"
          >
            <div className="w-8 h-8 rounded-lg gradient-accent-purple flex items-center justify-center group-hover:scale-110 transition-smooth shadow-glow-primary">
              <Zap className="w-4 h-4 text-white" fill="currentColor" />
            </div>
            <span className="font-display font-bold text-lg text-foreground tracking-tight">
              Creator<span className="text-gradient-primary">Fit</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="relative px-4 py-2 text-sm font-body font-medium text-muted-foreground hover:text-foreground group transition-colors duration-200"
                data-ocid={`nav-${link.label.toLowerCase()}`}
              >
                {link.label}
                <span className="absolute bottom-0.5 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200 rounded-full" />
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <button
              type="button"
              className="w-9 h-9 hidden sm:flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-200 rounded-lg hover:bg-muted/50"
              aria-label="Search"
              data-ocid="header-search"
              onClick={() => {
                window.location.href = "/explore";
              }}
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Notifications */}
            <button
              type="button"
              className="hidden sm:flex w-9 h-9 items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-200 rounded-lg hover:bg-muted/50 relative"
              aria-label="Notifications"
              data-ocid="header-notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-secondary" />
            </button>

            {/* Divider */}
            <div className="hidden sm:block w-px h-5 bg-border mx-1" />

            {/* Sign In — outlined */}
            <Link
              to="/signin"
              className="hidden sm:block"
              data-ocid="header-signin"
            >
              <button
                type="button"
                className="font-display font-bold text-sm px-4 py-2 rounded-lg border border-border text-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all duration-200"
              >
                Sign In
              </button>
            </Link>

            {/* Start Free Trial — filled */}
            <Link to="/signup" data-ocid="header-cta">
              <button
                type="button"
                className="hidden sm:flex font-display font-bold text-sm text-white px-5 py-2 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-glow-primary"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.69 0.28 311), oklch(0.65 0.27 25))",
                  boxShadow: "0 0 20px rgba(124,58,237,0.30)",
                }}
              >
                Start Free Trial
              </button>
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-200 rounded-lg hover:bg-muted/50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              data-ocid="header-mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="bg-card/95 backdrop-blur-xl border-t border-border px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="px-4 py-3 text-sm font-body font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
              data-ocid={`mobile-nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}

          <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-border">
            <Link
              to="/signin"
              onClick={() => setMobileMenuOpen(false)}
              data-ocid="mobile-signin"
            >
              <button
                type="button"
                className="w-full font-display font-bold text-sm px-4 py-2.5 rounded-lg border border-border text-foreground hover:border-primary/50 hover:text-primary transition-all duration-200"
              >
                Sign In
              </button>
            </Link>
            <Link
              to="/signup"
              onClick={() => setMobileMenuOpen(false)}
              data-ocid="mobile-cta"
            >
              <button
                type="button"
                className="w-full font-display font-bold text-sm text-white px-4 py-2.5 rounded-lg"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.69 0.28 311), oklch(0.65 0.27 25))",
                }}
              >
                Start Free Trial
              </button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
