# Portfolio Improvement Plan
> **Created:** 2026-04-25
> **Owner:** Rajmani Shukla
> **Scope:** Full redesign + content overhaul + bug fixes + new features

---

## 🎯 Goals
1. Fix all broken functionality (contact form, project links)
2. Establish a strong personal brand + visual identity
3. Elevate content quality (about, projects, skills, bio)
4. Add missing SEO infrastructure
5. Make it feel like a premium senior engineer's portfolio

---

## 🎨 New Theme & Design Direction

### Color Palette — "Dark Engineering"
Move away from the current flat white/gray to a richer, more premium feel.

```
Primary Background (dark): #0d0d0d  ← near-black, not pure black
Surface:                    #111827  ← gray-900
Card:                       #1f2937  ← gray-800
Border:                     #374151  ← gray-700
Accent (primary):           #6366f1  ← indigo-500 (replaces blue-600)
Accent glow:                #818cf8  ← indigo-400
Accent secondary:           #10b981  ← emerald-500 (for highlights/badges)
Text primary:               #f9fafb  ← gray-50
Text secondary:             #9ca3af  ← gray-400

Light mode:
Background:                 #fafafa
Surface:                    #ffffff
Card:                       #f8fafc
Border:                     #e2e8f0
Accent:                     #4f46e5  ← indigo-600
Text primary:               #0f172a  ← slate-900
Text secondary:             #475569  ← slate-600
```

### Typography
- **Font:** Keep Geist Sans (already loaded) — it's excellent
- **Hero name:** 80–96px bold, tight tracking
- **Section titles:** 40px bold with accent dot (already done ✅)
- **Body:** 16–18px, relaxed line-height

### Visual Language
- Subtle dot-grid or noise texture on hero background
- Glowing accent borders on hover (box-shadow with indigo glow)
- Gradient mesh blobs in hero (soft, blurred, large — not distracting)
- Terminal/code aesthetic elements in hero (optional typed effect)
- Section dividers: subtle gradient lines instead of hard borders

### Layout Changes
- Hero: Two-column layout (text left, profile photo right)
- Add a "stats bar" between Hero and About: years experience, companies, projects shipped
- Skills: Icon-based grid with categories and proficiency dots
- Projects: Card with image/screenshot thumbnail support
- Experience: Keep timeline, make it more visual

---

## 📋 Phase-wise Work Plan

---

### Phase 1 — Critical Fixes (Do First) 🔴
**Goal:** Make the site functionally complete before anything else

#### 1.1 Fix Contact Form
- **Problem:** POST to `/api/contact` — route doesn't exist
- **Fix:** Replace fetch with EmailJS client-side (no backend needed)
- Install: `npm install @emailjs/browser`
- Wire up: Service ID, Template ID, Public Key from EmailJS dashboard
- Add env vars: `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
- Files: `app/components/sections/Contact.tsx`

#### 1.2 Add GitHub / Live Links to All Projects
- **Problem:** All `project.link` and `project.github` are undefined
- **Fix:** Update `app/data/projects.ts` with real URLs
- For each project: add GitHub repo URL and/or demo URL
- For proprietary work (ShelfEx, Ordnance Factory): add a note card instead of broken links

#### 1.3 Fix Next.js Version
- **Problem:** `package.json` shows `next: "16.1.1"` — doesn't exist
- **Fix:** Run `npm install next@latest` or pin to `14.2.x` / `15.x`

---

### Phase 2 — Content Overhaul 🟠
**Goal:** Make the content compelling and human

#### 2.1 Rewrite Hero Title
```
Before: "Tech Lead | AI Engineer | Computer Teacher | Educator"
After:  "Tech Lead · Infrastructure & AI Systems"
```
- One clean line, two roles max
- Remove "Computer Teacher" and "Educator" from hero (can stay in Experience)

#### 2.2 Rewrite Tagline
```
Before: "Building scalable, reliable, and production-ready systems for high-growth startups."
After:  Something more personal and specific — e.g.:
        "I design infrastructure that lets AI ship fast and stay alive in production."
```

#### 2.3 Rewrite About Section
- Current text is resume-speak in 3rd/1st person mix
- New: conversational, 1st person, tells a story
- Structure:
  - Line 1: Who you are + what excites you
  - Line 2: What you've done (proof)
  - Line 3: What you're looking for / what drives you
- Example direction:
  > "I'm a Tech Lead who lives at the intersection of infrastructure and AI — 
  > the part where systems either hold up under pressure or fall apart. 
  > I've built ML pipelines at Wasserstoff, led cloud infrastructure for a US startup,
  > and spent time at IIT Guwahati hacking on real problems. 
  > I'm most useful when there's a hard scaling challenge and no playbook yet."

#### 2.4 Add Profile Photo
- Add `public/profile.jpg` (headshot — professional or clean casual)
- Show in Hero section (right column, rounded, with subtle glow ring)
- Also show small avatar in Header nav (optional)

#### 2.5 Enrich Projects Data
For each project, add:
- `image`: screenshot or mockup path
- `github`: actual GitHub URL
- `link`: live demo if available
- `featured`: boolean (show top 3 featured prominently)
- Add 1–2 new projects if available (open source, side projects, anything public)

#### 2.6 Expand Skills
Replace generic labels with a proper skills map:

```
Languages:      Python, C/C++, SQL, Bash, i4GL
Frameworks:     Flask, FastAPI, NumPy, Pandas, Scikit-learn
AI/ML:          YOLO, Faster R-CNN, OpenCV, NLTK, PyTorch (if used)
Cloud:          AWS (EC2, S3, Lambda), GCP, Vercel
Infrastructure: Docker, Kubernetes, Linux, CI/CD, Terraform (if used)
Monitoring:     Prometheus, Grafana (if used), logging
Tools:          Git, GitHub Actions, Postman, VS Code
```
Add icon support (use Devicons or SVG icons per skill)
Add proficiency level (dots or percentage bar — subtle)

#### 2.7 Update Education
- IIIT Hyderabad entry needs: year (e.g. 2022–2023), graduation status
- Add "GATE 2020 Qualified" as a badge/highlight on the education entry, not a separate education item

#### 2.8 Update Achievements
- CEHv9 (2018–2021): either update to current CEH version or replace with something more recent
- IIT Guwahati Hackathon: add what problem you solved, what prize, team size
- Add more: any AWS/GCP certifications? Any GitHub stars? Any publications?

#### 2.9 Handle Blog Page
- Option A: Hide from nav until you publish real posts
- Option B: Write 1 real post (even 400 words) on a topic you know well
- Recommended: Option B — even one good post signals expertise

---

### Phase 3 — Visual Redesign 🟡
**Goal:** Premium look, strong personal brand

#### 3.1 New Color System
- Implement new indigo/dark theme in `globals.css`
- Update CSS variables: `--accent` → indigo-500
- Update all `blue-*` references → `indigo-*` in components

#### 3.2 Hero Redesign
Current: Single column, text only
New:
```
┌──────────────────────────────────────────────┐
│  Greeting badge (✦ Available for work)        │
│                                               │
│  Rajmani Shukla         [  Profile Photo  ]   │
│  Tech Lead ·                                  │
│  Infrastructure & AI                          │
│                                               │
│  Tagline (1 sentence, punchy)                 │
│                                               │
│  [View Resume]  [Get in Touch]                │
│                                               │
│  LinkedIn  GitHub  HackerRank                 │
│                                               │
│  ── 3+ yrs exp ── 4 companies ── 7+ projects ─│
└──────────────────────────────────────────────┘
```
- Add soft gradient mesh blobs in background
- Add subtle dot/grid texture
- Animate text with Framer Motion stagger

#### 3.3 Stats Bar (New Section)
Add a horizontal stats strip between Hero and About:
```
| 3+ Years Experience | 4 Companies | 7+ Projects Shipped | GATE Qualified | IIT-G Hackathon |
```
Animated count-up numbers on scroll

#### 3.4 Scroll-Triggered Animations
- Install Framer Motion: `npm install framer-motion`
- Replace CSS `animate-fade-in` with Framer Motion `whileInView` variants
- Each section animates in as you scroll to it
- Stagger children in grids (projects, skills)

#### 3.5 Skills Section Redesign
- Add category icons
- Use a tab/filter system: All | Infrastructure | AI/ML | Engineering | Leadership
- Add proficiency indicators (subtle dot system: ●●●○○)

#### 3.6 Projects Section Redesign
- Add featured project(s) as large card at top (full-width, with image)
- Remaining projects in 3-col grid below
- Each card: image thumbnail, title, description, tech badges, GitHub + demo links

#### 3.7 Add "Open to Work" Banner (Optional)
- Animated badge in hero: "🟢 Open to Senior/Lead roles"
- Only if you're actively looking

#### 3.8 Glassmorphism Upgrade
- Update Card component: `backdrop-blur`, semi-transparent background
- Add glow effect on card hover: `box-shadow: 0 0 20px rgba(99, 102, 241, 0.15)`

#### 3.9 Custom Cursor (Optional / Dark mode only)
- Subtle custom cursor dot that follows mouse with slight lag
- Accent color dot, 8px, smooth trail

#### 3.10 Footer Redesign
- Add GitHub activity or "last updated" note
- Add "Open to work" status badge

---

### Phase 4 — SEO & Technical 🟢
**Goal:** Discoverable, shareable, technically clean

#### 4.1 Add `sitemap.ts`
```ts
// app/sitemap.ts
export default function sitemap() {
  return [
    { url: 'https://yoursite.com', lastModified: new Date() },
    { url: 'https://yoursite.com/blog', lastModified: new Date() },
  ]
}
```

#### 4.2 Add `robots.ts`
```ts
// app/robots.ts
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://yoursite.com/sitemap.xml',
  }
}
```

#### 4.3 JSON-LD Person Schema
Add to `layout.tsx`:
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Rajmani Shukla",
  "jobTitle": "Tech Lead",
  "url": "https://yoursite.com",
  "sameAs": [LinkedIn, GitHub, ...]
}
```

#### 4.4 OG Image
- Create `app/opengraph-image.tsx` (Next.js 14 auto-generates OG images)
- Design: dark background, name, title, accent colors
- Or: add a static `public/og-image.png` (1200×630)

#### 4.5 Favicon
- Replace default favicon with a proper personal logo/monogram
- Create: `RS` monogram in indigo on dark background
- Generate all sizes: 16, 32, 180 (apple-touch), 192, 512

#### 4.6 Analytics
- Add Vercel Analytics: `npm install @vercel/analytics`
- Add to `layout.tsx`: `<Analytics />`
- Free on Vercel, shows pageviews, visitors, referrers

#### 4.7 Performance
- Audit with Lighthouse — target 95+ on all metrics
- Add `loading="eager"` to hero image
- Lazy load all below-fold images
- Check for any unused imports

---

### Phase 5 — New Features (Nice to Have) 🔵
**Goal:** Stand out from generic portfolios

#### 5.1 "Now" Page
A `/now` page showing what you're currently working on, reading, or learning.
Simple, personal, updated occasionally. Rare enough that it stands out.

#### 5.2 Resume Page (In-Browser)
Instead of just a PDF download, build a `/resume` page that renders your resume beautifully in the browser, with a "Download PDF" button. Better UX, better SEO.

#### 5.3 GitHub Activity Widget
Pull live GitHub contribution graph or recent commits.
Use: `https://github-readme-stats.vercel.app` API or GitHub GraphQL API.

#### 5.4 Testimonials / Recommendations
Add a section with LinkedIn recommendations (with permission).
Even 2–3 strong quotes from colleagues/managers adds significant credibility.

#### 5.5 Tech Stack Showcase
A horizontal ticker/marquee of tech logos you work with.
Animated, subtle, adds visual interest without taking space.

#### 5.6 Blog (Real Posts)
- Install `next-mdx-remote` or use Sanity CMS (already familiar)
- Write 2–3 posts on topics you know:
  - "How I cut ML inference latency by 40% at Wasserstoff"
  - "From B.Tech to Tech Lead: what changed"
  - "Infrastructure lessons from building for AI startups"

---

## 📁 File Change Map

| File | Change |
|------|--------|
| `app/globals.css` | New color system, indigo theme, glow effects |
| `app/layout.tsx` | JSON-LD schema, OG image ref, Analytics |
| `app/page.tsx` | Add StatsBar section |
| `app/data/personal.ts` | Updated title, tagline, about text |
| `app/data/projects.ts` | Add links, images, featured flag |
| `app/data/skills.ts` | Full skills expansion, icons, proficiency |
| `app/data/education.ts` | Add IIIT-H year, fix GATE entry |
| `app/data/achievements.ts` | Update CEH, enrich hackathon entry |
| `app/components/sections/Hero.tsx` | Two-column layout, photo, gradient mesh |
| `app/components/sections/About.tsx` | New copy, better layout |
| `app/components/sections/Skills.tsx` | Icon grid, tabs, proficiency dots |
| `app/components/sections/Projects.tsx` | Featured card, image thumbnails |
| `app/components/sections/Contact.tsx` | Wire EmailJS |
| `app/components/sections/CodingProfiles.tsx` | Add real stats or remove |
| `app/components/ui/Card.tsx` | Glassmorphism, glow on hover |
| `app/components/ui/SectionWrapper.tsx` | Scroll-triggered animation wrapper |
| `app/components/layout/Header.tsx` | Indigo accent, avatar option |
| `app/components/layout/Footer.tsx` | Status badge, last updated |
| `app/sitemap.ts` | NEW — auto sitemap |
| `app/robots.ts` | NEW — robots config |
| `app/opengraph-image.tsx` | NEW — OG image |
| `app/api/contact/route.ts` | NEW — OR remove (use EmailJS instead) |
| `public/profile.jpg` | NEW — your headshot |
| `public/og-image.png` | NEW — 1200×630 OG image |
| `package.json` | Fix Next.js version, add framer-motion, emailjs |

---

## 🏁 Execution Order (Recommended)

```
Week 1:  Phase 1 (all critical fixes) + Phase 2 (content)
Week 2:  Phase 3 (visual redesign — theme, hero, skills, projects)
Week 3:  Phase 4 (SEO, OG, analytics, performance)
Week 4+: Phase 5 (new features — as time allows)
```

---

## ❓ Things I Need From You

Before building, confirm:
1. **Profile photo** — do you have one ready? (PNG/JPG, min 400×400)
2. **Project GitHub links** — share any public repos
3. **IIIT-H program** — graduation year? Still in progress?
4. **EmailJS** — do you have an account? Or should we set one up?
5. **Domain** — what's the current Vercel URL? (for OG/sitemap)
6. **Blog** — want to write posts or skip for now?
7. **Theme preference** — dark-first (like VS Code) or light-first with dark toggle?

---

*Plan created by OpenClaw assistant. Ready to execute phase by phase.*
