# Design Guidelines: Star Rating Feedback System

## Design Approach
**Selected Approach:** Design System - Material Design Principles  
**Justification:** This is a utility-focused feedback collection tool where clarity, usability, and trust are paramount. The multi-stage flow requires consistent, accessible patterns that guide users smoothly through rating, commenting, and submission.

## Core Design Elements

### A. Color Palette

**Light Mode (Primary):**
- Background: 0 0% 98% (soft white)
- Surface: 0 0% 100% (pure white)
- Primary: 217 91% 60% (trustworthy blue - for buttons, active stars)
- Secondary: 210 11% 71% (neutral gray for inactive elements)
- Negative Feedback Accent: 0 84% 60% (attention red for bad experience button)
- Success: 142 71% 45% (positive green for completion)
- Text Primary: 220 13% 18% (dark charcoal)
- Text Secondary: 215 14% 55% (medium gray)

**Dark Mode:**
- Background: 220 13% 12%
- Surface: 220 13% 16%
- Primary: 217 91% 65%
- Text on dark: 0 0% 95%

### B. Typography

**Font Stack:** 
- Primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- Fallback: System fonts for performance

**Hierarchy:**
- Stage Headers: 32px/40px, weight 700, tracking -0.02em
- Subheadings: 20px/28px, weight 600
- Body Text: 16px/24px, weight 400
- Helper Text: 14px/20px, weight 400, secondary color
- Button Text: 16px/20px, weight 600, uppercase tracking 0.05em

### C. Layout System

**Spacing Units:** Tailwind units of 4, 6, 8, 12, 16, 20 for consistent rhythm
- Container: max-w-xl (36rem) centered
- Vertical stage spacing: py-12 to py-16
- Component gaps: gap-6 to gap-8
- Button padding: px-8 py-3

### D. Component Library

**1. Star Rating Component**
- Size: 64px × 64px per star (text-6xl)
- Inactive state: Outlined star, secondary color
- Hover state: Filled star with 80% opacity, primary color, scale(1.1) transform
- Active/Selected: Filled star, primary color, pulse animation on selection
- Spacing: gap-3 between stars
- Progressive fill: When star 3 clicked, stars 1-3 fill

**2. Button Variants**

Primary Submit Buttons:
- Background: Primary blue
- Padding: px-8 py-3.5
- Border radius: rounded-lg (8px)
- Font: 16px, weight 600, uppercase
- Hover: Slightly darker, subtle lift shadow
- Disabled: 50% opacity

Negative Feedback Button:
- Background: Negative red
- White text, bold weight
- Larger size: px-10 py-4
- Pulsing attention animation (subtle)

Social Platform Buttons:
- Side-by-side layout (grid-cols-2 gap-4)
- Icon + Text combination
- Google: White bg, Google brand colors for icon
- Facebook: Facebook blue (#1877F2)
- Min-width: 160px each
- Icon size: 24px, text: 16px weight 600

**3. Form Elements**

Textarea (Comments):
- Width: w-full, min-height: 128px
- Border: 2px solid, secondary color
- Focus: Primary color border, subtle glow
- Padding: p-4
- Border radius: rounded-lg
- Placeholder: Secondary text color

**4. Stage Transitions**

Loading Animation:
- Centered hourglass spinner
- Primary color
- Size: 48px × 48px
- Smooth fade in/out between stages (300ms)

**5. Navigation & Flow**

Multi-Stage Container:
- Each stage occupies full container width
- Fade transitions between stages
- Vertical centering with min-h-screen
- Stages:
  1. Star Rating (stages_stars)
  2. Platform Selection OR Redirect Message
  3. Comment Collection (for negative feedback)
  4. Thank You Confirmation

### E. Interactions & Animations

**Star Interactions:**
- Hover: Scale(1.1), 150ms ease-out
- Click: Brief scale(1.15) bounce, fill animation
- Progressive fill on hover (show what rating would be)

**Button States:**
- Default: Solid background
- Hover: Subtle lift (translateY(-1px)) + deeper shadow
- Active: Slight press (translateY(1px))
- Focus: 2px outline offset for accessibility

**Stage Transitions:**
- Fade out current (200ms) → Fade in next (200ms)
- Smooth opacity changes
- No slide animations (too playful for feedback context)

**Loading State:**
- Rotating hourglass icon
- Subtle pulse on "redirecting" text
- 3-second minimum display before redirect

## Special Considerations

**Trust & Professionalism:**
- Clean, uncluttered layouts with ample whitespace
- Professional color choices (blue conveys trust)
- Clear, concise copy at each stage
- Visible progress indication

**Mobile Responsiveness:**
- Stars: Reduce to 48px on mobile (text-5xl)
- Container padding: px-4 on mobile, px-8 on desktop
- Social buttons: Stack vertically on mobile (grid-cols-1)
- Touch targets: Minimum 48px × 48px

**Accessibility:**
- High contrast ratios (WCAG AA minimum)
- Focus indicators on all interactive elements
- Screen reader labels on star rating
- Keyboard navigation support
- ARIA labels for stage changes

**Visual Hierarchy:**
Each stage follows this pattern:
1. Large, bold heading (what we're asking)
2. Supporting subtext (why/how)
3. Primary interaction element (stars, buttons, textarea)
4. Action button (appears after interaction starts)

**No Images Needed:** This is a functional form - rely on typography, color, and icons for visual interest. The star icons themselves provide sufficient visual branding.