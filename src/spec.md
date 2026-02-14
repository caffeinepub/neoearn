# Specification

## Summary
**Goal:** Build the NeoEarn universe-themed site with a futuristic landing experience plus Internet Identity auth, a student dashboard, admin task management, referrals, and a privacy-safe leaderboard backed by a single Motoko actor.

**Planned changes:**
- Create a responsive futuristic landing page (dark space gradient, neon accents, glassmorphism, smooth animations, modern typography).
- Implement landing sections: Hero (headline “Earn From The Future 🚀”, CTA “Start Earning Free”), How It Works (3 steps w/ icons), Earning Methods, Live earnings counter, Student leaderboard, Testimonials, Footer with social links.
- Add performant star/particle background with prefers-reduced-motion support and an optional lightweight 3D accent.
- Implement Internet Identity login/logout and gate dashboard/admin routes behind authentication/authorization.
- Build student dashboard showing backend-driven task list (title/type/reward/status), wallet balance, and referral code/link with basic stats.
- Implement backend models/APIs in one Motoko main actor for tasks, per-student task status, wallet balances, referrals, and computed leaderboard; expose public query methods for landing data.
- Add admin panel + backend allowlist authorization for creating/updating/enabling/disabling/listing tasks.
- Add an animated live earnings counter that derives/persists value without WebSockets and respects reduced motion.
- Add AdSense-ready layout placeholders (no external scripts) with standard ad slot sizes.
- Ensure responsiveness and accessibility (keyboard navigation, focus states, contrast, semantic structure).
- Add and wire generated static images (logo, favicon, hero background) from `frontend/public/assets/generated`.

**User-visible outcome:** Visitors can browse a polished NeoEarn landing page with animated space effects and sections, log in with Internet Identity to access a student dashboard with tasks/wallet/referrals, view a public leaderboard, and (as an admin) manage tasks via an admin panel.
