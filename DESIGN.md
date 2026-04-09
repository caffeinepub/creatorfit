# Design Brief: Premium Creator Fitness Platform

## Tone & Purpose
Premium dark-themed fitness marketplace. Customers discover, enroll in, and track progress in creator-led programs. Emotional tone: aspirational, energetic, community-driven. Aesthetic: luxury meets modern fitness.

## Visual Direction
Refined maximalism with bold typography and intentional depth. Deep charcoal (#0a0a0f) background feels luxury. Electric purple (#9333ea), bright cyan (#22d3ee), warm orange (#f97316) accents create energy without chaos. Full-bleed creator photography with dark overlay gradients. Smooth 0.3s transitions on all interactive elements. Mobile-first, premium at every scale.

## Color Palette (OKLCH)

| Token | Dark | Usage |
|-------|------|-------|
| Background | `0.06 0 0` | Deep charcoal, near-black page background |
| Foreground | `0.96 0 0` | Text, high contrast white |
| Card | `0.12 0 0` | Elevated surfaces, darker charcoal |
| Primary | `0.69 0.28 311` | Electric purple, CTA, interactive elements |
| Secondary | `0.65 0.27 25` | Warm orange, secondary accent, energy |
| Accent | `0.78 0.26 210` | Bright cyan, tertiary highlight, focus states |
| Muted | `0.2 0 0` | Disabled, subtle borders, dividers |
| Destructive | `0.68 0.22 22` | Red, error and warning states |
| Border | `0.2 0 0` | 1px dividers, card borders |

## Typography

- **Display:** Space Grotesk, 72px+ bold, tight line-height (1.1), geometric premium feel
- **Body:** DM Sans, 16px regular, 1.5 line-height, highly readable
- **Mono:** Geist Mono, 14px, charts and code snippets
- **Hierarchy:** Display for page/section titles, body for copy, mono for stats

## Elevation & Depth (Dark Mode)

| Zone | Background | Treatment | Usage |
|------|-----------|-----------|-------|
| Header | `bg-card/40` with backdrop blur | 1px border-primary bottom | Navigation, sticky, always visible |
| Hero | Full-bleed creator image | Dark gradient overlay (0.2→0.65 opacity) | Featured creator, maximum impact |
| Content sections | `bg-background` alternating `bg-card` | Subtle top/bottom borders on transitions | Main content flow, clear hierarchy |
| Cards | `bg-card` | `shadow-card`, 1px border, hover: scale 1.05 + glow | Creator profiles, program cards |
| CTA buttons | Gradient primary→accent | 44px+ height, hover: opacity 0.9 + glow | Primary actions |
| Footer | `bg-card` | 1px border-primary top, muted text | Links, copyright, support |

## Spacing & Rhythm
- Container max-width: 1400px, padding 2rem
- Grid gap: 1.5rem (24px)
- Section padding: 4rem vertical (mobile: 2rem)
- Card radius: 12px, button radius: 4px
- Staggered entry animations on scroll

## Component Patterns
- **Buttons:** Primary (purple), Secondary (coral), Tertiary (outline), Destructive (red). Min 44px height. Icon + text when possible.
- **Cards:** Image, title, subtitle, CTA. Hover: lift + glow. Border accent on focus.
- **Forms:** Minimal labels, large inputs, clear CTAs, inline validation
- **Progress:** Circular ring or bar, color-coded (primary/secondary/accent)
- **Creator avatar:** 64px+ with badge overlay (verified, popular, new)

## Motion & Micro-interactions
- Default: `transition-smooth` (0.3s ease), hover states use `transition-fast` (0.2s)
- Card hover: scale 1.05 + shadow-elevated + glow-purple
- Button hover: opacity 0.9 + scale 1.02, smooth
- Modal enter: fade-in 0.4s + slide-up 0.5s eased
- List items: staggered slide-up 0.5s on load
- Focus states: 2px ring-accent with glow-purple inner shadow
- Icon: scale-up 0.3s, used on card reveals

## Signature Details
- **Electric accent hierarchy:** Purple primary, coral secondary, cyan tertiary. Never default blue.
- **Bold typography dominance:** Display font appears everywhere, creates instant premium feel.
- **Creator-centric imagery:** Full-bleed photos with gradient overlays, not abstract icons.
- **Intentional density:** Not sparse, not crowded. Every zone has purpose.
- **Smooth micro-interactions:** Elevate cards, glow accents, staggered animations make the interface feel alive.

## Constraints
- No generic AI gradients; gradients used sparingly: button CTA, hero overlay, accent text only
- AA+ contrast maintained: text on all backgrounds tested for readability
- Animations max 0.5s on load; performance budget maintained
- Mobile-first responsive: test at 375px (mobile), 768px (tablet), 1400px (desktop)
- Fonts: Space Grotesk (display, bold) + DM Sans (body, 16px) always

## Differentiation
Premium creator fitness platform that feels like a community, not a marketplace. Bold Space Grotesk typography makes headlines memorable and premium. Electric purple/cyan/orange accents create energy without chaos. Smooth micro-interactions (0.2–0.3s) make every hover feel intentional. Intentional depth through card elevation, shadows, and layered backgrounds. Every zone (header, content, footer) has deliberate styling — nothing generic or unfinished.
