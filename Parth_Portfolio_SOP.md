# 🕷️ SOP: Spider-Man 2099 Themed Developer Portfolio
### For: Parth Jain | AI/ML Engineer & Developer
### Version: 1.0 | Intended Recipient: AI Code Generator

---

## 🎯 MISSION BRIEF

Build a **single-page, fully responsive developer portfolio website** for Parth Jain — a 3rd-year B.Tech student specializing in AI/ML. The site must feel like it was **pulled from 2099** — cyberpunk-futuristic, dark, electric, and alive. Think Miguel O'Hara's world: neon blue-red chromatic splits, holograms, scanlines, glitch effects, and a sense that the UI itself is part of the cityscape.

This is NOT a conventional portfolio. There are no pastel cards, no generic hero sections, no LinkedIn-blue buttons. Every pixel should feel like it belongs in Nueva York, 2099.

---

## 🎨 VISUAL IDENTITY (NON-NEGOTIABLE)

### Color Palette
```
--bg-void:        #00000A       /* Deep space black */
--bg-surface:     #050514       /* Dark navy surface */
--accent-blue:    #1A8FFF       /* Spider 2099 electric blue */
--accent-red:     #FF1A1A       /* Danger red */
--accent-cyan:    #00F5FF       /* Hologram cyan */
--text-primary:   #E8F4FD       /* Near-white */
--text-muted:     #6A8BA8       /* Dim blue-grey */
--grid-line:      rgba(26,143,255,0.08)  /* Subtle grid */
--glow-blue:      0 0 20px rgba(26,143,255,0.6)
--glow-red:       0 0 20px rgba(255,26,26,0.6)
```

### Typography
- **Display/Logo font**: `Orbitron` (Google Fonts) — for name, section headers, nav
- **Body font**: `Rajdhani` (Google Fonts) — clean, slightly condensed, futuristic feel
- **Code/Terminal font**: `JetBrains Mono` (Google Fonts) — for skill tags, code snippets
- **Accent/Glitch font**: `Bebas Neue` — for large decorative numbers, section counts

### Key Visual Motifs
1. **Animated background grid** — faint perspective grid lines that pulse/breathe
2. **Chromatic aberration splits** — hover effects where text splits into red/blue ghost offset
3. **Scanline overlay** — subtle horizontal scanlines across the whole page (CSS pseudo-element)
4. **Holographic cards** — cards with iridescent shimmer on hover (CSS conic-gradient)
5. **Spider web SVG** — decorative corner web elements (not tacky, geometric & sharp)
6. **Glitch text animation** — on page load and on hover for the hero name
7. **Custom cursor** — a red spider crosshair that trails blue
8. **Data stream sidebar** — a thin right-edge panel with scrolling binary/hex code

---

## 🏗️ SITE ARCHITECTURE

Build as a **single HTML file** with embedded CSS and JS (no frameworks, no build tools required). All external dependencies loaded via CDN.

### Page Sections (in order):

```
1. LOADER SCREEN
2. NAV
3. HERO
4. ABOUT
5. SKILLS
6. PROJECTS
7. EXPERIENCE & EDUCATION
8. ACHIEVEMENTS
9. EASTER EGG / FUN ZONE
10. CONTACT
11. FOOTER
```

---

## 📐 SECTION SPECIFICATIONS

---

### 1. LOADER SCREEN
- Full-screen black with a Spider-Man 2099 logo SVG (geometric spider) drawing itself via `stroke-dashoffset` animation
- A progress bar below it labeled `INITIALIZING NEURO-INTERFACE...`
- Glitch flicker effect before dissolving into the main site
- Duration: ~2.5 seconds, then fade out

---

### 2. NAV
- Fixed top, full-width
- Left: `PARTH.EXE` in Orbitron with a blinking cursor `_`
- Right: nav links — `//ABOUT`, `//SKILLS`, `//PROJECTS`, `//CONTACT`
- Background: `rgba(0,0,10,0.85)` with `backdrop-filter: blur(12px)`
- Bottom border: 1px animated gradient line (blue → red → cyan)
- Active section indicator: a small red spider dot next to the active nav item
- Mobile: hamburger that opens a full-screen overlay nav

---

### 3. HERO SECTION

**Content:**
- Large label above name: `> SPIDER-VERSE ENTRY DETECTED` (typewriter animation)
- Name: **`PARTH JAIN`** in massive Orbitron (clamp between 60px–120px)
  - On load: glitch animation (CSS keyframes shifting red/blue channels)
  - Chromatic split version: `.name::before` in red offset, `.name::after` in blue offset
- Subtitle: `AI/ML Engineer · Builder · Problem Solver` with each word fading in staggered
- Below: Two CTA buttons:
  - `[ DOWNLOAD RESUME ]` — filled blue, hover turns red
  - `[ VIEW MY WORK ]` — outlined, hover fills with scanline pattern
- Right side (desktop): Animated spider-web silhouette of a figure (SVG or CSS art)
- Background: Animated perspective city grid + floating holographic data fragments

**Animation sequence on load:**
1. Grid lines draw in from center
2. Glitch name appears
3. Subtitle words stagger in
4. CTAs slide up
5. Spider figure assembles from lines

---

### 4. ABOUT SECTION

**Layout:** Two-column (60/40 split on desktop, stacked on mobile)

**Left column:**
- Section label: `// ABOUT.EXE`
- Intro paragraph (write this): *"Hey — I'm Parth. A 3rd-year Computer Science student specializing in AI/ML at Poornima University, Jaipur. I build things that think, speak, and see. From voice-controlled assistants to computer vision apps, I'm drawn to tech that bridges the gap between human and machine."*
- Second paragraph: *"When I'm not training models or debugging at 2am, I'm probably on LeetCode, chasing new certifications, or imagining what software in 2099 might look like."*
- Two fun stat boxes below:
  - `100+ LeetCode Problems Solved`
  - `85%+ Model Accuracy — Consistently`

**Right column:**
- A "terminal window" UI component
- Displays a fake terminal bio:
```
$ whoami
> parth_jain
$ cat interests.txt
> AI/ML | Computer Vision | Voice Interfaces
> Competitive Programming | Sci-Fi | Building Cool Stuff
$ cat status.txt
> Available for internships & collaborations
> Location: Jaipur, Rajasthan 🇮🇳
```
- Terminal has blinking cursor, auto-types on scroll-into-view

---

### 5. SKILLS SECTION

**Label:** `// SKILLS.MATRIX`

**Layout:** Grouped by category. Each category is a "panel" with a holographic header.

**Categories & Skills:**

| Category | Skills |
|---|---|
| Languages | Python, C++, C, SAS, SAS Viya |
| ML & AI | TensorFlow, PyTorch, OpenCV, Prompt Engineering |
| Web | HTML, CSS |
| Dev Tools | GitHub, VS Code |
| Databases | MongoDB, MySQL |
| Specialized | Speech Recognition, Text-to-Speech, DSA |

**Each skill rendered as:**
- A pill/tag with a faint blue border
- On hover: border glows, chromatic split effect, slight scale up
- Background fill: `rgba(26, 143, 255, 0.1)`

**Background detail:** Faint rotating spider-web SVG behind the section

---

### 6. PROJECTS SECTION

**Label:** `// ACTIVE MISSIONS`

**Project Cards:**

---

#### Project 1: NETRA
- **Tagline:** `Visual Intelligence for the Blind`
- **Description:** *A Gemini-powered Python app that narrates real-time event descriptions to visually impaired users. Uses computer vision (OpenCV) and LLMs to understand scenes — birthdays, gatherings — and narrates them like a human would.*
- **Tech tags:** `Python` `Gemini API` `OpenCV` `pyttsx3` `LLM`
- **Card detail:** Include a small animated "eye scanning" icon (CSS animation, radar sweep)

---

#### Project 2: PC ASSISTANT
- **Tagline:** `Your Voice-Powered System Commander`
- **Description:** *A voice-controlled personal assistant built on Python + Gemini API. Automates daily tasks — open apps, search the web, manage files — all through speech. Tested with real users.*
- **Tech tags:** `Python` `Gemini API` `MongoDB` `Speech Recognition` `Computer Vision`
- **Card detail:** Include a small animated "mic waveform" visualizer (CSS bars)

---

**Card Design:**
- Dark holographic card: `background: linear-gradient(135deg, rgba(26,143,255,0.05), rgba(255,26,26,0.05))`
- Left accent bar: 3px solid gradient (blue top → red bottom)
- Corner: small spider icon
- Hover: card lifts, glow intensifies, scanlines appear over card
- `[ VIEW ON GITHUB ]` button per card

**Add a placeholder card:**
> `// MISSION IN PROGRESS — CLASSIFIED`
> A locked card that's blurred, teasing the next project

---

### 7. EXPERIENCE & EDUCATION SECTION

**Label:** `// SYSTEM LOG`

**Rendered as a vertical timeline** with alternating left-right entries on desktop.

**Timeline line:** Glowing blue vertical line with animated pulse traveling down it.

**Entries:**

```
[2024] TRAINEE — Linux World
       13 May – 27 June, 2024
       Built & deployed 3 ML models (85%+ accuracy)
       Automated workflows with TTS + Speech Recognition
       Stack: Python · MongoDB · OpenCV · Gemini API

[2023–2027] B.Tech CSE (AI/ML) — Poornima University, Jaipur
            CGPA: 8.5

[2023] XII CBSE — Mahaveer Public School, Jaipur
       80%

[2021] X CBSE — Sunbeam School Lahartara, Varanasi
       97.7%
```

Each entry:
- Hexagonal timeline node (SVG) that glows on scroll-into-view
- Entry card slides in from left/right with `IntersectionObserver`

---

### 8. ACHIEVEMENTS SECTION

**Label:** `// ACHIEVEMENT UNLOCKED`

**Style:** Gaming achievement cards — like Xbox/PS achievement pop-ups but cyberpunk-styled.

**Each achievement:**
- Icon on left (use relevant emoji or SVG: 🏅🧠🏆💻)
- Title bold in Orbitron
- Short description in Rajdhani
- A faint shimmer animation sweeping across each card (like a trophy gleaming)

**Achievements to include:**
1. 🧠 **SAS Certified Specialist** — Machine Learning Using SAS Viya
2. 📊 **SAS Viya Badge Stack** — Programming 1, Viya Programming, Essential Stats, ML Using SAS Viya
3. 🏆 **Ranked 16th / 200** — Google Gen AI Study Jams, Poornima University
4. 💻 **100+ LeetCode Problems** — Core DSA (Arrays, Trees, DP, Graphs)

---

### 9. EASTER EGG / FUN ZONE

This is what makes the site memorable. Include at least **2 of these interactive elements:**

**Option A — KONAMI CODE Easter Egg:**
- If user types `↑ ↑ ↓ ↓ ← → ← → B A`, trigger full-screen Spider-Man 2099 suit-up animation + a message: `"With great power comes great responsibility — and great code."`

**Option B — Spider-Sense Terminal:**
- A hidden `/console` section (triggered by clicking a tiny spider icon in footer)
- Users can type fake commands: `ls projects`, `cat resume.txt`, `run netra.py`
- Returns fun pre-scripted responses

**Option C — "Current Status" Live Widget:**
- Shows a fake real-time status:
  - `🟢 Currently: Debugging at 2am`
  - `📍 Location: Nueva York... jk, Jaipur`
  - `☕ Coffee level: CRITICAL`
  - Rotates through 5–6 statuses every few seconds

**Implement all three if possible.**

---

### 10. CONTACT SECTION

**Label:** `// OPEN CHANNEL`

**Layout:** Centered, minimal

**Content:**
- Tagline: `"Let's build something that doesn't exist yet."`
- Email: `parthjain2005@gmail.com` — displayed as a glowing chip, click to copy
- GitHub: `github.com/Parth-2024` — button with GitHub icon
- LinkedIn: `linkedin.com/in/jain-parth-aiml` — button with LinkedIn icon
- Phone: `+91 9260943507` (optional — can be listed with a "WhatsApp" icon)

**Visual:** Animated signal/ping circles radiating from a center point (like a radar) behind the section text

---

### 11. FOOTER

- Left: `PARTH.EXE © 2099` in small Orbitron
- Center: A tiny animated spider walking across the footer line
- Right: `// ALL SYSTEMS NOMINAL`
- Full-width top border: thin animated gradient line

---

## ⚙️ TECHNICAL REQUIREMENTS

### Structure
- **Single HTML file** — everything embedded (no separate CSS/JS files needed)
- All fonts from Google Fonts CDN
- No frameworks required (Vanilla JS + CSS)
- Smooth scroll behavior: `scroll-behavior: smooth`

### Performance
- Use `IntersectionObserver` for all scroll-triggered animations (no scroll event listeners)
- Lazy-load any heavy SVGs
- Preload fonts in `<head>`

### Animations (must-haves)
- [ ] Glitch text keyframe animation (for hero name)
- [ ] Scanline overlay (CSS `::after` on body, subtle opacity)
- [ ] Holographic card shimmer (CSS `background: conic-gradient`)
- [ ] Timeline pulse animation
- [ ] Typewriter effect for hero subtitle and terminal section
- [ ] Background grid parallax (subtle, CSS or JS)
- [ ] Custom cursor (red spider crosshair)

### Responsiveness
- Fully responsive: mobile (≤480px), tablet (≤768px), desktop (≥1024px)
- Nav collapses to hamburger on mobile
- Two-column layouts stack to single column on mobile
- Font sizes use `clamp()` for fluid scaling

### Accessibility
- All interactive elements keyboard-navigable
- `alt` text on all images/SVGs
- ARIA labels on icon buttons
- Reduced motion media query: `@media (prefers-reduced-motion: reduce)` — disable glitch/scanline effects

---

## 📦 EXTERNAL DEPENDENCIES (CDN ONLY)

```html
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;600&family=JetBrains+Mono:wght@400;700&family=Bebas+Neue&display=swap" rel="stylesheet">

<!-- No JS frameworks needed — pure vanilla -->
```

---

## 🔗 LINKS & DATA TO HARDCODE

| Field | Value |
|---|---|
| Full Name | Parth Jain |
| Email | parthjain2005@gmail.com |
| Phone | +91 9260943507 |
| GitHub | https://github.com/Parth-2024 |
| LinkedIn | https://linkedin.com/in/jain-parth-aiml |
| University | Poornima University, Jaipur |
| Degree | B.Tech CSE (AI/ML) — CGPA 8.5 — Graduating 2027 |
| LeetCode Handle | (Add if available) |

---

## 🚫 THINGS TO EXPLICITLY AVOID

- No white or light backgrounds
- No default blue `#0070f3` link colors
- No generic card shadows (box-shadow: 0 2px 4px rgba(0,0,0,0.1)) — use colored glows only
- No Inter, Roboto, or system fonts
- No purple gradient hero sections (the 2023 AI portfolio cliché)
- No stock photo avatars or placeholder profile images
- No cookie-cutter "I am a developer and I love coding" bios
- No Bootstrap or Tailwind — write real CSS
- No spinning loader spinners — the spider web loader only

---

## ✅ DELIVERABLE CHECKLIST

Before considering the build complete, verify:

- [ ] Loader screen works and transitions cleanly
- [ ] Hero name glitch animation fires on load
- [ ] Custom cursor appears and functions
- [ ] All sections animate on scroll-into-view
- [ ] Terminal section auto-types correctly
- [ ] Easter eggs are functional (Konami code, spider terminal, status widget)
- [ ] Mobile layout is clean and usable
- [ ] All links are correct and open in new tab
- [ ] `Copy email` button copies to clipboard
- [ ] Reduced motion query is implemented
- [ ] No console errors on load
- [ ] Background grid is visible but not distracting
- [ ] Scanlines are subtle (opacity ≤ 0.04)

---

*End of SOP. This document is complete and self-contained. Feed it directly to your AI code generator of choice.*

*"The only hero who fits the future is the one who builds it."*
*— Nueva York, 2099*
